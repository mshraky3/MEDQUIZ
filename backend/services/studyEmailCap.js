/**
 * At most one study reminder per student per 7 days.
 *
 * Each reminder job had its own dedupe stamp, so one student could get the
 * inactivity, streak, feedback, comeback, never-started and progress mails in
 * the same week. They now share accounts.last_study_email_at.
 *
 *   held back by the cap : inactivity, streak, feedback, comeback,
 *                          never_started, progress_digest
 *   sent anyway, but they start the 7 days : trial_ended (once per account),
 *                          exam_reminder (the student set the date)
 *   not counted          : welcome, codes, invoices, expiry/renewal mail
 *
 * The condition goes in the candidate query's WHERE, so a held-back student is
 * never stamped as mailed and is picked up again once the 7 days pass.
 */
export const STUDY_EMAIL_GAP_DAYS = 7;

export const studyEmailDueSql = (alias = '') => {
    const col = `${alias ? `${alias}.` : ''}last_study_email_at`;
    return `(${col} IS NULL OR ${col} < NOW() - INTERVAL '${STUDY_EMAIL_GAP_DAYS} days')`;
};
