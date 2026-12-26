// Starts the local video preview:  node dev/preview.mjs  (then open http://localhost:5188)
// Sample data only; no real server or database is called.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.env.SQB_VIDEO_DIR ||= path.resolve(app, '../../../../_private-data/SQB/video-lessons');
process.chdir(app);

const server = await createServer({ server: { port: Number(process.env.PREVIEW_PORT) || 5188, strictPort: true } });
await server.listen();
server.printUrls();
