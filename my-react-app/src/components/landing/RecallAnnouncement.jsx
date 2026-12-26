import React from 'react';
import Icon from '../common/Icon.jsx';
import { useCopy, LocaleLink as Link } from '../../i18n';
import { safeTrack } from '../../utils/analytics.js';
import { collectionPath } from '../../seo/pastPapers.js';
import recallAnnouncementCopy from '../../i18n/copy/recallAnnouncement.js';
import { recallNewsLive } from './recallNews.js';
import './RecallAnnouncement.css';

/** "December 2026 recall set is here": a small card under the hero (same pattern as ThemeAnnouncement). */
const RecallAnnouncement = () => {
    const t = useCopy(recallAnnouncementCopy);
    if (!recallNewsLive()) return null;

    return (
        <section className="ra-card" aria-label={t.sectionLabel}>
            <div className="ra-preview" role="img" aria-label={t.previewLabel}>
                <span className="ra-month">{t.monthShort}</span>
                <span className="ra-range">{t.range}</span>
            </div>

            <div className="ra-body">
                <p className="ra-kicker">
                    <span className="ra-tag">{t.tag}</span>
                    <span>{t.from}</span>
                </p>
                <h2 className="ra-title">
                    <Icon name="sparkles" size={20} />
                    <span>{t.title}</span>
                </h2>
                <p className="ra-text">{t.body}</p>
                <p className="ra-more">
                    <span>{t.more}: </span>
                    <Link
                        to={collectionPath('snle-recall')}
                        onClick={() => safeTrack('landing_recall_announcement_click', { set: 'november_2026_snle' })}
                    >
                        {t.moreSnle}
                    </Link>
                    <span aria-hidden="true"> · </span>
                    <Link
                        to={collectionPath('sdle-recall-2025')}
                        onClick={() => safeTrack('landing_recall_announcement_click', { set: 'november_2026_sdle' })}
                    >
                        {t.moreSdle}
                    </Link>
                </p>
            </div>

            <div className="ra-actions">
                <Link
                    to={collectionPath('smle-december-recall')}
                    className="btn primary ra-btn"
                    onClick={() => safeTrack('landing_recall_announcement_click', { set: 'december_2026' })}
                >
                    <Icon name="stethoscope" size={17} />
                    <span>{t.cta}</span>
                </Link>
            </div>
        </section>
    );
};

export default RecallAnnouncement;
