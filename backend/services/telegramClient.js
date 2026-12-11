/**
 * Thin wrapper over the Telegram Bot API (https://core.telegram.org/bots/api).
 * No bot framework — this is a webhook-driven serverless deploy (Vercel), so
 * there is no long-lived process for a library like grammy/telegraf to hold
 * a polling loop in. axios is already a dependency; that's all this needs.
 *
 * Mirrors services/mailer.js's shape: one place every Telegram call goes
 * through, so nothing else in the backend talks to api.telegram.org directly.
 */

import axios from 'axios';
import FormData from 'form-data';

const API_BASE = 'https://api.telegram.org';
export const SITE_URL = 'https://www.smle-question-bank.com';

function token() {
    const t = process.env.TELEGRAM_BOT_TOKEN;
    if (!t) throw new Error('TELEGRAM_BOT_TOKEN is not set');
    return t;
}

async function call(method, payload) {
    const url = `${API_BASE}/bot${token()}/${method}`;
    try {
        const { data } = await axios.post(url, payload, { timeout: 10000 });
        if (!data.ok) {
            throw new Error(`Telegram API ${method} failed: ${data.description || 'unknown error'}`);
        }
        return data.result;
    } catch (err) {
        // axios rejects on any non-2xx status BEFORE the `!data.ok` check above ever
        // runs, so most real Telegram error descriptions (which come back on 4xx) were
        // getting replaced by axios's generic "Request failed with status code 400" —
        // masking the actual reason (e.g. callers matching on error text, like the
        // "already gone" check in telegramJobs.runMessageCleanupJob, never matched).
        const description = err.response?.data?.description;
        if (description) throw new Error(`Telegram API ${method} failed: ${description}`);
        throw err;
    }
}

/** Inline "visit the site" button attached to most bot/channel messages — the actual funnel. */
export function siteButton(text = 'Try more on SQB', utm = 'bot') {
    return {
        inline_keyboard: [[{ text, url: `${SITE_URL}/?utm_source=telegram&utm_medium=${utm}` }]],
    };
}

export function sendMessage(chatId, text, opts = {}) {
    return call('sendMessage', {
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        ...opts,
    });
}

/**
 * Explanations are stored with the website's **bold** / *italic* markers
 * (components/common/ExplanationPanel.jsx). Telegram does not read them here and
 * would show the asterisks, so keep the words and drop the markers.
 */
export function stripMarkdown(text) {
    return String(text).replace(/\*\*([^*]+)\*\*|\*([^*]+)\*/g, (_, bold, italic) => bold ?? italic);
}

/**
 * Native Telegram "quiz" poll — Telegram itself highlights the correct answer
 * and shows `explanation` after the voter answers, so no follow-up message is
 * needed for that part.
 *
 * `isAnonymous: false` only works in a private chat (DM) or a group — polls
 * posted to a channel MUST be anonymous, so voter identity (and therefore
 * per-user correctness) can only ever be tracked for DM quizzes.
 */
export function sendQuizPoll(chatId, { question, options, correctOptionIndex, explanation, isAnonymous = true, replyMarkup }) {
    return call('sendPoll', {
        chat_id: chatId,
        question: question.slice(0, 300),
        options: options.map((o) => String(o).slice(0, 100)),
        type: 'quiz',
        correct_option_id: correctOptionIndex,
        explanation: explanation ? stripMarkdown(explanation).slice(0, 200) : undefined,
        is_anonymous: isAnonymous,
        reply_markup: replyMarkup,
    });
}

/** Photo upload (Buffer) with a caption — used for the weekly channel topic-summary card. */
export async function sendPhoto(chatId, photoBuffer, { caption, replyMarkup, filename = 'card.png' } = {}) {
    const form = new FormData();
    form.append('chat_id', chatId);
    form.append('photo', photoBuffer, { filename, contentType: 'image/png' });
    if (caption) form.append('caption', caption.slice(0, 1024));
    form.append('parse_mode', 'HTML');
    if (replyMarkup) form.append('reply_markup', JSON.stringify(replyMarkup));

    const url = `${API_BASE}/bot${token()}/sendPhoto`;
    const { data } = await axios.post(url, form, { headers: form.getHeaders(), timeout: 20000 });
    if (!data.ok) throw new Error(`Telegram API sendPhoto failed: ${data.description || 'unknown error'}`);
    return data.result;
}

/**
 * Delete a message the bot sent, via the Bot API. Telegram hard-caps this at
 * ~48 hours regardless of admin/can_delete_messages status — confirmed
 * directly against @sqb_exam, contrary to what this comment used to claim.
 * There is no way around that via the Bot API. Since channel posts here live
 * 7-10 days before cleanup, this function can't actually delete them once
 * they're due — see services/telegramUserClient.js, which does the real
 * deletion as a logged-in user account (no age limit for channel admins).
 * This stays as the fallback runMessageCleanupJob uses until that's set up.
 */
export function deleteMessage(chatId, messageId) {
    return call('deleteMessage', { chat_id: chatId, message_id: messageId });
}

export function setWebhook(url, secretToken) {
    return call('setWebhook', {
        url,
        secret_token: secretToken,
        allowed_updates: ['message', 'poll_answer'],
    });
}

export function deleteWebhook() {
    return call('deleteWebhook', {});
}

export function getWebhookInfo() {
    return call('getWebhookInfo', {});
}

export function getMe() {
    return call('getMe', {});
}
