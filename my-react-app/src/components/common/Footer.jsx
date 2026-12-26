import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { UserContext } from '../../UserContext';
import { userTrack } from '../../utils/tracks.js';
import { TELEGRAM_HUB_PATH, telegramUrl, trackForPath } from '../../utils/telegramChannels.js';
import { trackTelegramClick } from '../../utils/telegramClick.js';

import { SHOW_GROUP_PLANS } from '../../config/features.js';
import Icon from './Icon.jsx';
import { Wordmark } from './Brand.jsx';
import { useCommon, useLang, LanguageToggle, LocaleLink as Link } from '../../i18n';
import storiesData from '../../seo/data/successStories.json';
import './Footer.css';

import { TIKTOK_URL } from '../../config/social.js';

/**
 * Compact footer: a brand row with the ways to reach us, one row of page
 * links, then the legal links and the small print. Every link is at least
 * 44px tall, so keep the list short: each thing appears once (TikTok is the
 * icon only, /contact is the "Contact us" link only).
 *
 * /guides is included deliberately: the landing page's "Essential links" card
 * was removed, and this is now the only internal link to it — dropping both
 * would strand a whole content section with no path in.
 */
const storyCount = Array.isArray(storiesData?.stories) ? storiesData.stories.length : 0;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const t = useCommon();
  const { dir } = useLang();
  // The channel of the page's exam, else of the signed-in student's track.
  const { pathname } = useLocation();
  const account = useContext(UserContext)?.user;
  const channelTrack = trackForPath(pathname) || (account ? userTrack(account) : 'medical');
  const channelUrl = telegramUrl(channelTrack);

  const links = [
    { to: '/about', label: t.nav.about },
    { to: '/guides', label: t.nav.guides },
    // The only try-before-signup path there is. Placed above the reading
    // pages because for someone still deciding, playing beats reading.
    // Same rule as the prerendered footer nav: the page does not exist
    // until a student has written something, so neither does the link.
    ...(storyCount > 0 ? [{ to: '/success-stories', label: t.footer.successStories }] : []),
    { to: '/questions', label: t.footer.freeQuestions },
    { to: '/past-papers', label: t.footer.collections },
    // Every Telegram channel in one place; the icon above goes to one of them.
    { to: TELEGRAM_HUB_PATH, label: t.footer.telegramChannels },
    { to: '/faq', label: t.nav.faq },
    // Group plans are otherwise advertised in exactly one place (the landing
    // band). This is the link that reaches them from every other page.
    ...(SHOW_GROUP_PLANS ? [{ to: '/groups', label: t.footer.groupPlans }] : []),
    // Suggestions is reachable from /contact only now (a button there) — not
    // its own nav entry. Its route and SEO stay published; just the link.
    { to: '/contact', label: t.footer.contactUs },
    // Nothing to log in to or sign up for once signed in.
    ...(account ? [] : [
      { to: '/login', label: t.nav.login },
      { to: '/signup', label: t.nav.signup },
    ]),
  ];

  const legalLinks = [
    { to: '/terms', label: t.footer.terms },
    { to: '/refund-policy', label: t.footer.refund },
    { to: '/privacy', label: t.footer.privacy },
    { to: '/delete-account', label: t.footer.deleteAccount },
  ];

  return (
    <footer className="footer" dir={dir}>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            {/* The product name is "SQB" in both languages —
                it is the brand. */}
            <span className="footer-logo"><Wordmark /></span>
            <p className="footer-tagline">{t.footer.tagline}</p>
          </div>

          <div className="footer-reach">
            {/* Icon buttons: the accessible name carries the channel and
                the href carries the value. */}
            <a
              className="footer-icon-btn"
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.telegram}
              title={t.footer.telegram}
              onClick={() => trackTelegramClick(channelTrack, 'footer')}
            >
              <Icon name="telegram" size={20} />
            </a>
            <a
              className="footer-icon-btn"
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.tiktok}
              title={t.footer.tiktok}
            >
              <Icon name="tiktok" size={20} />
            </a>
            <a
              className="footer-icon-btn"
              href="mailto:alshraky3@gmail.com"
              aria-label={`${t.footer.email}: alshraky3@gmail.com`}
              title="alshraky3@gmail.com"
            >
              <Icon name="mail" size={20} />
            </a>
            <LanguageToggle className="footer-lang-toggle" />
          </div>
        </div>

        <nav className="footer-nav" aria-label={t.footer.platform}>
          {links.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <nav className="footer-legal-links" aria-label={t.footer.legal}>
            {legalLinks.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </nav>
          <div className="footer-fine">
            <p>{t.footer.rights(currentYear)}</p>
            <p>{t.footer.legalEntity}</p>
            <p>{t.footer.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
