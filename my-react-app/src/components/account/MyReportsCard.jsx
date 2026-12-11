import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Globals from '../../global.js';
import { useCopy, useLang } from '../../i18n';
import { formatDate } from '../../i18n/format.js';
import accountCopy from '../../i18n/copy/account.js';
import './MyReportsCard.css';

const FIRST_SHOWN = 3;

/**
 * The student's own question reports and what came of each one. Renders nothing for someone who has never sent a
 * report, and nothing if the request fails: it is a thank-you, not something the account page may break over.
 */
const MyReportsCard = ({ username, sessionToken }) => {
    const t = useCopy(accountCopy).reports;
    const { lang } = useLang();
    const [data, setData] = useState(null);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        let cancelled = false;
        axios.get(`${Globals.URL}/api/my-question-reports`, {
            params: { username },
            headers: { Authorization: `Bearer ${sessionToken}` },
        }).then((res) => {
            if (!cancelled) setData(res.data);
        }).catch(() => {});
        return () => { cancelled = true; };
    }, [username, sessionToken]);

    if (!data?.reports?.length) return null;

    const { totals, reports } = data;
    const shown = showAll ? reports : reports.slice(0, FIRST_SHOWN);

    return (
        <section className="account-card my-reports">
            <h2 className="account-subheading">{t.heading}</h2>
            <p className="account-note">{t.thanks}</p>

            <dl className="my-reports-totals">
                {[['sent', totals.sent], ['accepted', totals.accepted], ['notAccepted', totals.notAccepted], ['pending', totals.pending]]
                    .map(([key, value]) => (
                        <div key={key}>
                            <dt>{t[key]}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
            </dl>

            <ul className="my-reports-list">
                {shown.map((r) => (
                    <li key={r.id}>
                        <div className="my-reports-head">
                            <span className={`my-reports-chip is-${r.outcome}`}>{t.outcome[r.outcome]}</span>
                            <span className="my-reports-date">{formatDate(r.createdAt, lang)}</span>
                        </div>
                        {/* Question text is never translated; dir="auto" keeps it readable inside the Arabic page. */}
                        <p className="my-reports-question" dir="auto">{r.questionText}</p>
                        {r.reason && <p className="my-reports-line">{t.yourReason} <bdi className="my-reports-quote">{r.reason}</bdi></p>}
                        {r.change === 'removed' && <p className="my-reports-line is-change">{t.removed}</p>}
                        {r.change === 'question_fixed' && <p className="my-reports-line is-change">{t.questionFixed}</p>}
                        {r.change === 'answer_changed' && (
                            <p className="my-reports-line is-change">
                                {t.answerChanged} {t.from} <bdi>{r.oldAnswer}</bdi> {t.to} <bdi>{r.newAnswer}</bdi>
                            </p>
                        )}
                        {r.note && <p className="my-reports-line">{t.ourReply} <bdi className="my-reports-quote">{r.note}</bdi></p>}
                    </li>
                ))}
            </ul>

            {!showAll && reports.length > FIRST_SHOWN && (
                <button type="button" className="account-secondary" onClick={() => setShowAll(true)}>
                    {t.showAll(reports.length)}
                </button>
            )}
        </section>
    );
};

export default MyReportsCard;
