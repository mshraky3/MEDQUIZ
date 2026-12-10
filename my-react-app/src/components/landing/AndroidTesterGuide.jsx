import React, { useState } from 'react';
import Icon from '../common/Icon.jsx';
import { openedSteps } from '../../utils/androidApp.js';
import { currentDevice } from '../../utils/androidTesters.js';
import { safeGetItem, safeSetItem } from '../../utils/safeStorage.js';

const SUPPORT_EMAIL = 'alshraky3@gmail.com';

/**
 * The three steps, all on screen as large numbered buttons. The website cannot
 * see what happened on Google's pages, so a tapped button only says "opened"
 * (never "done") and the highlight moves to the next one. What was opened is
 * remembered per account, because phones often reload a tab left in the
 * background.
 */
const AndroidTesterGuide = ({ steps, guide, email, username, onOpen, noLink, terms }) => {
    const storageKey = 'sqb_android_opened_' + username;
    const [opened, setOpened] = useState(() => openedSteps(safeGetItem(storageKey)));
    const next = steps.find((step) => !opened.includes(step.key))?.key;
    const device = currentDevice();

    const open = (key) => {
        onOpen(key);
        if (opened.includes(key)) return;
        const all = [...opened, key];
        safeSetItem(storageKey, all.join(','));
        // After the browser has followed the link, not before.
        setTimeout(() => setOpened(all), 600);
    };

    return (
        <div className="atl-guide">
            {device === 'ios' ? <p className="atl-device">{guide.ios}</p> : null}
            {device === 'other' ? <p className="atl-device">{guide.desktop}</p> : null}
            <div className="atl-account" role="note">
                <strong>{guide.accountTitle}</strong>
                <span>{guide.accountBody}</span>
                <span>{guide.accountSaved} <bdi>{email}</bdi></span>
            </div>
            <ol className="atl-flow">
                {steps.map((step, index) => {
                    const inner = (
                        <>
                            <span className="atl-flow-num" aria-hidden="true">{index + 1}</span>
                            <span className="atl-flow-text">
                                <strong>{step.title}</strong>
                                <span>{step.href ? step.hint : noLink}</span>
                                {opened.includes(step.key) ? (
                                    <span className="atl-flow-opened"><Icon name="check" size={14} aria-hidden="true" /> {guide.opened}</span>
                                ) : null}
                            </span>
                        </>
                    );
                    return (
                        <li key={step.key}>
                            {step.href ? (
                                <a
                                    className={step.key === next ? 'atl-flow-btn is-next' : 'atl-flow-btn'}
                                    href={step.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => open(step.key)}
                                >
                                    {inner}
                                    <Icon name="chevron-right" size={20} aria-hidden="true" />
                                </a>
                            ) : <div className="atl-flow-btn">{inner}</div>}
                            {step.notes.length ? (
                                <ul className="atl-flow-notes">
                                    {step.notes.map((line) => <li key={line}>{line}</li>)}
                                    <li>{guide.signin.account} <bdi>{username}</bdi></li>
                                </ul>
                            ) : null}
                        </li>
                    );
                })}
            </ol>
            <p className="atl-keep">{guide.keep}</p>
            <details className="atl-help">
                <summary>{guide.helpTitle}</summary>
                <ul>{guide.help.map((tip) => <li key={tip}>{tip}</li>)}</ul>
                <p>{guide.helpContact} <a href={`mailto:${SUPPORT_EMAIL}`}><bdi>{SUPPORT_EMAIL}</bdi></a></p>
            </details>
            <p className="atl-terms">{terms}</p>
        </div>
    );
};

export default AndroidTesterGuide;
