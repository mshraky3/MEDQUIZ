/**
 * What the server itself adds to a funnel event: the visitor's country, a mark
 * on automated traffic, and the one `signup_source` row per new account.
 * Everything lives in funnel_events.props; there is no column for it.
 */

/** Two-letter country from Vercel's edge header, or null (local, unknown). */
export function requestCountry(req) {
    const code = String(req?.headers?.['x-vercel-ip-country'] || '').toUpperCase();
    return /^[A-Z]{2}$/.test(code) && code !== 'XX' ? code : null;
}

// Cubot is a phone brand, hence the look-behind. The Android app sends okhttp,
// which is deliberately not on this list.
const BOT_AGENT = /(?<!cu)bot\b|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|externalhit|web preview|phantomjs|puppeteer|playwright|selenium|curl\/|wget\/|python|scrapy|go-http-client|axios\/|node-fetch|undici/i;

/** Why this request looks automated ('agent' | 'no_agent' | 'webdriver'), or null. */
export function botReason(req, props) {
    if (props?.webdriver === true) return 'webdriver';
    const agent = req?.headers?.['user-agent'];
    if (!agent) return 'no_agent';
    return BOT_AGENT.test(agent) ? 'agent' : null;
}

/**
 * `props` with the server's own `country` and `bot`; whatever the client sent
 * under those two names is dropped. A bot's event is kept and marked, so a wrong
 * rule here can be seen and corrected: every count must skip rows with `bot`.
 */
export function withRequestContext(props, req) {
    const { country: _country, bot: _bot, webdriver: _webdriver, ...rest } = props ?? {};
    const country = requestCountry(req);
    const bot = botReason(req, props);
    return { ...rest, ...(country && { country }), ...(bot && { bot }) };
}

/** The answers to "where did you hear about us?" (HeardFrom.jsx has the same list). */
export const HEARD_FROM = ['google', 'ai', 'telegram', 'tiktok', 'whatsapp', 'friend', 'other'];

const CHANNELS = new Set(['ai', 'search', 'social', 'chat', 'direct', 'internal', 'other']);
const UTM = ['utm_source', 'utm_medium', 'utm_campaign'];
const text = (value, max) => (typeof value === 'string' && value ? value.slice(0, max) : null);

function hostOf(referrer) {
    try { return new URL(referrer).hostname.toLowerCase().slice(0, 100); } catch (_) { return null; }
}

/**
 * The props of `signup_source`. `first` is what the browser stored on its first
 * visit (utils/analytics.js) and `landing` the props of this browser's
 * landing_view, for one that came before `first` was stored.
 */
export function signupSource(first, landing) {
    const seen = first && typeof first === 'object' ? first : null;
    const from = seen || landing;
    if (!from) return { channel: 'unknown' };
    const source = {
        landing: text(seen ? seen.landing : landing.landingPath, 200),
        referrer_host: seen ? text(seen.referrer_host, 100) : hostOf(landing.referrer),
        channel: CHANNELS.has(from.channel) ? from.channel : 'unknown',
    };
    for (const key of UTM) source[key] = text(from[key], 100);
    // Rows from before 2026-12-29 call a visit from ChatGPT's app "direct".
    if (/^(chatgpt|openai|perplexity|claude|gemini|copilot)/i.test(source.utm_source || '')) source.channel = 'ai';
    return source;
}
