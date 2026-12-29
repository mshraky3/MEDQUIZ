import React from 'react';
import { useCopy } from '../../i18n';
import authCopy from '../../i18n/copy/auth.js';
import './HeardFrom.css';

/**
 * "Where did you hear about us?" One optional tap in the steps a new account
 * goes through anyway: the code screen (e-mail) and the terms popup (Google).
 * Nothing waits for it; a second tap takes the answer back. Signup.jsx sends
 * the answer as `heard_from` once the account exists.
 */
const HeardFrom = ({ value, onChange }) => {
    const t = useCopy(authCopy).heardFrom;
    return (
        <fieldset className="hfx">
            <legend className="hfx-title">{t.title} <span>{t.optional}</span></legend>
            <div className="hfx-options">
                {t.options.map(([key, label]) => (
                    <button
                        key={key}
                        type="button"
                        className="hfx-option"
                        aria-pressed={value === key}
                        onClick={() => onChange(value === key ? null : key)}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </fieldset>
    );
};

export default HeardFrom;
