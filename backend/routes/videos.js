/**
 * Video lessons. Mounted behind requireSession.
 *
 *   GET /api/videos/catalog  what this account's track can watch
 *   GET /api/videos/:id      one video: playing links, captions, questions
 *
 * The exam comes from the session's track, never from the request. Free accounts
 * open the first lesson of each specialty (the study path's rule); for a locked
 * video they get its name only, never a link, a transcript or a question.
 */
import express from 'express';
import { checkSubscriptionAccess } from '../services/paymentService.js';
import { createVideoLibrary } from '../services/videoLibrary.js';
import { logger } from '../utils/observability.js';
import { notifyBackendError } from '../services/errorNotificationService.js';

const EXAM_OF_TRACK = { medical: 'SMLE', nursing: 'SNLE', dental: 'SDLE', public_health: 'SPHLE', radiology: 'SRTLE' };

async function isSubscriber(db, accountId) {
    const result = await db.query(
        `SELECT subscription_status, subscription_expiry_date, is_admin_created, grandfathered_at
           FROM accounts WHERE id = $1`,
        [accountId],
    );
    return checkSubscriptionAccess(result.rows[0] || null).allowed;
}

export function videosRouter(library = createVideoLibrary()) {
    const router = express.Router();

    // Links and questions are per account: no shared cache may keep them.
    router.use((req, res, next) => { res.set('Cache-Control', 'private, no-store'); next(); });

    const fail = (res, error) => {
        logger.error('[videos] storage error:', error);
        res.status(503).json({ message: 'Videos are not available right now' });
    };

    router.get('/catalog', async (req, res) => {
        try {
            const videos = await library.catalog(EXAM_OF_TRACK[req.userTrack]);
            res.json(videos ? { enabled: true, videos } : { enabled: false, videos: [] });
        } catch (error) {
            fail(res, error);
        }
    });

    router.get('/:id', async (req, res) => {
        try {
            const video = await library.find(EXAM_OF_TRACK[req.userTrack], req.params.id);
            if (!video) return res.status(404).json({ message: 'Video not found' });

            // Not 402: the client reads a 402 as "the free questions ran out".
            if (!video.free && !(await isSubscriber(req.db, req.accountId))) {
                return res.json({ ...video, locked: true, chapters: [], clues: [], traps: [], quiz: [], media: {} });
            }

            const content = await library.content(video);
            if (!content) {
                // Listed in the catalog but its page data is missing: our fault, though the answer is a 404.
                const missing = Object.assign(new Error(`Video ${video.id} is listed but has no lesson data`), {
                    name: 'VIDEO_DATA_MISSING', statusCode: 500,
                });
                await notifyBackendError(missing, { originalUrl: '/api/videos/:id', method: 'GET', headers: {} }).catch(() => {});
                return res.status(404).json({ message: 'Video not found' });
            }
            return res.json({ ...video, ...content });
        } catch (error) {
            return fail(res, error);
        }
    });

    return router;
}

export default videosRouter;
