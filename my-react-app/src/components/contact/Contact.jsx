import React, { useState, useContext } from 'react';
import { reportFetchFailure } from '../../utils/errorTracking.js';
import { Link } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import Spinner from '../common/Spinner.jsx';
import { UserContext } from '../../UserContext';
import { userTrack } from '../../utils/tracks.js';
import { TELEGRAM_HUB_PATH, orderedChannels } from '../../utils/telegramChannels.js';
import { trackTelegramClick } from '../../utils/telegramClick.js';
import { TIKTOK_HANDLE, TIKTOK_URL } from '../../config/social.js';
import Globals from '../../global.js';
import { LocaleLink, useCopy, useLang } from '../../i18n';
import supportCopy from '../../i18n/copy/support.js';
import './Contact.css';

// Support is by email only. Someone who prefers WhatsApp adds their number to
// the email and we follow up there, so no phone number is published.
const SUPPORT_EMAIL = 'alshraky3@gmail.com';

const Contact = () => {
    // The form is reachable while signed out, so this is best-effort: when we
    // do know who is writing, tell the inbox which track they study — a
    // "content is wrong" message means different things per track.
    const { user } = useContext(UserContext);
    const t = useCopy(supportCopy).contact;
    const { dir } = useLang();
    // Decorative "go" arrows point the way the page reads.
    const arrow = dir === 'rtl' ? '←' : '→';

    const [form, setForm] = useState({
        name: '',
        mobile: '',
        subject: 'subscription',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Send email notification to admin. Uses the shared API base like
            // every other request — hardcoding the production host meant this
            // one form kept posting to prod from local/preview builds.
            const response = await fetch(`${Globals.URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: form.name,
                    mobile: form.mobile,
                    subject: form.subject || t.mailSubject,
                    message: form.message,
                    track: user ? userTrack(user) : null,
                    username: user?.username || null
                })
            });
            if (!response.ok) reportFetchFailure('/api/contact', 'POST', response);

            if (response.ok) {
                setSuccess(true);
                setForm({ name: '', mobile: '', subject: 'subscription', message: '' });
            } else {
                throw new Error(t.failed);
            }
        } catch (error) {
            // A refused request was reported above; this is a dead connection or a code fault.
            if (error.name === 'TypeError') reportFetchFailure('/api/contact', 'POST', error);
            console.error('Error sending message:', error);
            // Fallback to email client
            const subject = encodeURIComponent(form.subject || t.mailSubject);
            const body = encodeURIComponent(`
Name: ${form.name}
Mobile: ${form.mobile}

Message:
${form.message}

---
${t.mailFooter}
            `);

            const mailtoLink = `mailto:alshraky3@gmail.com?subject=${subject}&body=${body}`;
            window.location.href = mailtoLink;
            setSuccess(true);
            setForm({ name: '', mobile: '', subject: 'subscription', message: '' });
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        {
            icon: 'mail',
            title: t.email,
            value: 'alshraky3@gmail.com',
            link: 'mailto:alshraky3@gmail.com'
        }
    ];

    if (success) {
        return (
            <div className="contact-container" dir={dir}>
                <div className="contact-card success">
                    <div className="success-icon"><Icon name="check-circle" size={40} /></div>
                    <h2>{t.successTitle}</h2>
                    <p>{t.successBody}</p>
                    <div className="contact-fallback">
                        <p>{t.successAlso}</p>
                        <div className="contact-fallback-links">
                            <a href={`mailto:${SUPPORT_EMAIL}`} className="contact-fallback-link">
                                <Icon name="mail" size={15} /> {SUPPORT_EMAIL}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="contact-container" dir={dir}>
            <div className="contact-card">
                <div className="contact-header">
                    <h1>{t.title}</h1>
                    <p>{t.subtitle}</p>
                </div>

                <a href={`mailto:${SUPPORT_EMAIL}`} className="contact-cta">
                    <span className="contact-cta-icon"><Icon name="mail" size={20} /></span>
                    <span className="contact-cta-text">
                        <strong>{t.emailCta}</strong>
                        <small>{t.emailHint}</small>
                    </span>
                    <span className="contact-cta-arrow" aria-hidden="true">{arrow}</span>
                </a>

                <div className="contact-content">
                    {/* Contact Information */}
                    <div className="contact-info-section">
                        <div className="contact-info-grid">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="contact-info-item">
                                    <div className="info-icon">
                                        <Icon name={info.icon} size={22} />
                                    </div>
                                    <div className="info-content">
                                        <h3>{info.title}</h3>
                                        {info.link ? (
                                            <a href={info.link} className="info-link" target="_blank" rel="noopener noreferrer">
                                                {info.value}
                                            </a>
                                        ) : (
                                            <p>{info.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {/* All three channels, the student's own first. */}
                            <div className="contact-info-item contact-telegram">
                                <div className="info-icon">
                                    <Icon name="telegram" size={22} />
                                </div>
                                <div className="info-content">
                                    <h3>{t.telegram}</h3>
                                    <ul className="contact-tg-list">
                                        {orderedChannels(user ? userTrack(user) : null).map((c) => (
                                            <li key={c.track}>
                                                <a
                                                    href={c.url}
                                                    className="info-link"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={() => trackTelegramClick(c.track, 'contact')}
                                                >
                                                    <span>{c.exam}</span> <bdi>{c.handle}</bdi>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                    <LocaleLink to={TELEGRAM_HUB_PATH} className="info-link contact-tg-all">
                                        {t.telegramAll}
                                    </LocaleLink>
                                    <a href={TIKTOK_URL} className="info-link contact-tg-all" target="_blank" rel="noopener noreferrer">
                                        {t.tiktok} <bdi>{TIKTOK_HANDLE}</bdi>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* The one entry point to /suggestions left in the app —
                            the footer link and the /quizs hub button are gone.
                            A real <Link>, not <a href>, so it's a client-side
                            navigation instead of a full page reload. */}
                        <Link to="/suggestions" className="suggestions-button">
                            <span className="suggestions-icon" aria-hidden="true"><Icon name="lightbulb" size={20} /></span>
                            <div className="suggestions-text">
                                <span className="suggestions-title">{t.suggestionsTitle}</span>
                                <span className="suggestions-subtitle">{t.suggestionsSubtitle}</span>
                            </div>
                            <span className="suggestions-arrow" aria-hidden="true">{arrow}</span>
                        </Link>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-section">
                        <h2>{t.formTitle}</h2>
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">{t.name}</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={form.name}
                                        onChange={handleInputChange}
                                        placeholder={t.namePlaceholder}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="mobile">{t.mobile}</label>
                                    <input
                                        type="tel"
                                        id="mobile"
                                        name="mobile"
                                        value={form.mobile}
                                        onChange={handleInputChange}
                                        placeholder={t.mobilePlaceholder}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">{t.subject}</label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleInputChange}
                                >
                                    {/* The values are stable keys the admin
                                        inbox reads — only the labels change. */}
                                    <option value="subscription">{t.subjectSubscription}</option>
                                    <option value="report issue">{t.subjectIssue}</option>
                                    <option value="other">{t.subjectOther}</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">{t.message}</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={form.message}
                                    onChange={handleInputChange}
                                    placeholder={t.messagePlaceholder}
                                    rows="3"
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="submit-button"
                                disabled={loading}
                            >
                                {loading ? (
                                    <div className="loading-spinner">
                                        <Spinner size="sm" />
                                        {t.sending}
                                    </div>
                                ) : (
                                    (<><Icon name="send" size={16} /> {t.send}</>)
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
