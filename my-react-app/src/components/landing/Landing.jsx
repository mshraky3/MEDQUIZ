import React, { Suspense, lazy, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { safeTrack, trackFunnel } from '../../utils/analytics.js';
import Icon from '../common/Icon.jsx';
import LessonDemo from './LessonDemo.jsx';
import TopicBoard from './TopicBoard.jsx';
import PlayMark from './PlayMark.jsx';
import { BrandBook, Wordmark } from '../common/Brand.jsx';
import { Ecg, HeroStage, Scoreboard, TopicMarquee, HowItWorks } from './LandingVisuals.jsx';
import ExamCountdown from './ExamCountdown.jsx';
import InstallPrompt from '../common/InstallPrompt.jsx';
import Globals from '../../global.js';
import { UserContext } from '../../UserContext';
import { TRACKS, MEDICAL, NURSING, DENTAL, PUBLIC_HEALTH, RADIOLOGY, pick } from '../../utils/tracks.js';
import { useCopy, useLang, LanguageToggle, LocaleLink as Link, formatNumber, formatDate } from '../../i18n';
import ThemeToggle from '../../theme/ThemeToggle.jsx';
import landingCopy from '../../i18n/copy/landing.js';
import mockExamCopy from '../../i18n/copy/mockExam.js';
import recallAnnouncementCopy from '../../i18n/copy/recallAnnouncement.js';
import { MOCKS, MOCK_EXAM_KEYS } from '../../utils/mockExam.js';
import nationalDayCopy from '../../i18n/copy/nationalDay.js';
import { WhiteFridayStrip } from '../common/WhiteFridayOffer.jsx';
import { useNationalDayOffer } from '../../utils/nationalDay.js';
import { GoldenStrip } from '../common/GoldenMonths.jsx';
import RecallAnnouncement from './RecallAnnouncement.jsx';
import { recallNewsLive } from './recallNews.js';
import TelegramCard from './TelegramCard.jsx';
import AndroidTestersTeaser from './AndroidTestersTeaser.jsx';
import useAndroidOffer from './useAndroidOffer.js';
import { clearAndroidReturn } from '../../utils/androidReturn.js';
import { currentDevice } from '../../utils/androidTesters.js';
import { useGoldenMonths } from '../../utils/goldenMonths.js';
import { SHOW_GROUP_PLANS } from '../../config/features.js';
import { VIDEO_COUNTS } from '../../config/videoCounts.js';
import './Landing.css';

// Campaign sections: far down the page, or not running at all.
const WhiteFridaySection = lazy(() => import('./WhiteFridaySection.jsx'));
const GoldenMonthsSection = lazy(() => import('./GoldenMonthsSection.jsx'));
const AndroidTestersSection = lazy(() => import('./AndroidTestersSection.jsx'));

/**
 * The worked example inside the explanations section — a shortened but
 * otherwise faithful copy of a real entry from the bank, including the four
 * section labels every imported explanation uses (see
 * backend/scripts/buildExplanationSet.js).
 *
 * It lives here rather than in the copy files because it is NOT translated:
 * explanations are study content and render in English under both site
 * languages, exactly as ExplanationPanel renders them in the app. Showing an
 * Arabic mock-up here would promise something the product does not do.
 */
const EXPLANATION_SAMPLE = {
  stem: 'Primary dysmenorrhea — why is this the answer?',
  blocks: [
    {
      label: 'Core Concept:',
      lines: [
        'Excess endometrial prostaglandin (PGF2α) drives uterine hypercontractility and ischaemia, with no underlying pelvic pathology.',
      ],
    },
    {
      label: 'Clinical Presentation:',
      lines: [
        'Crampy suprapubic pain starting with the flow, settling within 48–72 hours.',
        'Regular cycles, onset within a few years of menarche.',
      ],
    },
    {
      label: 'Diagnosis:',
      lines: [
        'Clinical, from the history and a normal examination.',
        'A normal pelvic ultrasound supports the diagnosis rather than making it — it is what separates this from endometriosis and adenomyosis.',
      ],
    },
    {
      label: 'Management:',
      lines: [
        'NSAIDs started at or just before the onset of flow, plus local heat.',
        'Combined hormonal contraception when ongoing suppression is needed.',
      ],
    },
  ],
};

const EXAM_ICONS = { SMLE: 'stethoscope', SNLE: 'pill', SDLE: 'shield-check', SPHLE: 'globe', SRTLE: 'zap' };

const Landing = () => {
  const navigate = useNavigate();
  const { user, sessionToken, logout } = useContext(UserContext);
  const t = useCopy(landingCopy);
  const tm = useCopy(mockExamCopy);
  const tr = useCopy(recallAnnouncementCopy);
  const tnd = useCopy(nationalDayCopy);
  const { lang, dir } = useLang();

  // The National Day offer, or null when none is on sale (or the request
  // failed). Everything below that changes for the offer branches on this one
  // value, so with it null the page is byte-for-byte the ordinary page.
  const nd = useNationalDayOffer();
  // Golden Months (a free bonus month, no price change), or null when off.
  const gm = useGoldenMonths();
  // Android testers offer: one request, drawn as a hero line and a section.
  const androidOffer = useAndroidOffer();
  // The hero line is only for phones that can install the app.
  const onAndroid = currentDevice() === 'android';

  /**
   * The five exams, in one shape, so their cards are the same size and say the
   * same things. Names and topics come from tracks.js, so the landing page can
   * never drift from what the signup picker and the quiz launcher call them.
   */
  const descOf = { [MEDICAL]: t.tracks.medicalDesc, [NURSING]: t.tracks.nursingDesc, [DENTAL]: t.tracks.dentalDesc };
  const exams = [MEDICAL, NURSING, DENTAL, PUBLIC_HEALTH, RADIOLOGY].map((key) => {
    const track = TRACKS[key];
    // "Saudi Medical Licensing Exam (SMLE)" -> SMLE
    const code = /\((\w+)\)/.exec(track.exam.en)[1];
    return {
      key,
      code,
      title: pick(track.label, lang),
      desc: descOf[key] || pick(track.blurb, lang),
      page: `/exams/${code.toLowerCase()}`,
      videos: VIDEO_COUNTS[key] || 0,
      specialties: track.specialties.map((sp) => ({ name: pick(sp.label, lang), icon: sp.icon })),
    };
  });
  const videoTotal = exams.reduce((sum, e) => sum + e.videos, 0);

  // Bank size and deck count, counted from the database on request rather than
  // typed into the copy. /api/public/stats has existed (and been cached) for a
  // while with nothing calling it; this is the first consumer.
  //
  // Plain fetch, no apiClient: this page is the anonymous entry point and must
  // not pull axios into the landing bundle, and an anonymous visitor has no
  // session for the interceptor to attach anyway. Failure is silent — the
  // page reads complete without the numbers, and a broken number would undo
  // exactly the credibility they are meant to build.
  const [liveStats, setLiveStats] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${Globals.URL}/api/public/stats`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && data.questionsTotal > 0) setLiveStats(data);
      })
      .catch(() => { /* the line simply does not render */ });
    return () => controller.abort();
  }, []);

  // The four figures under the hero. The bank and deck counts are live; if they
  // have not arrived, a floor that was true on 26 Dec 2026 is shown with a "+".
  const answered = liveStats?.questionsAnsweredThisMonth || 0;
  const scores = [
    { key: 'bank', icon: 'clipboard', value: liveStats?.questionsTotal || 18600, plus: !liveStats, ...t.score.bank, to: '/questions' },
    { key: 'videos', icon: 'monitor', value: videoTotal, ...t.score.videos },
    // Real activity is the better third figure; a quiet month falls back to the decks.
    answered >= 1000
      ? { key: 'answered', icon: 'users', value: answered, ...t.score.answered }
      : { key: 'answered', icon: 'book-open', value: liveStats?.summaryDecks || 40, plus: !liveStats, ...t.score.decks },
    {
      key: 'free', icon: 'zap', value: 10, ...t.score.free,
      ...(user ? {} : { to: '/signup', onClick: () => trackSignupClick('stats') }),
    },
  ];

  // On phones the start button is pinned to the bottom, but only once the one in
  // the hero has scrolled away: two copies of it on the first screen is noise.
  const heroCta = useRef(null);
  const [heroCtaGone, setHeroCtaGone] = useState(false);
  useEffect(() => {
    if (!heroCta.current || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => setHeroCtaGone(!entry.isIntersecting));
    io.observe(heroCta.current);
    return () => io.disconnect();
  }, []);

  // Mirrors Navbar's definition so both agree on what counts as "logged in".
  const isAuthenticated = !!(user && user.id && sessionToken);

  // Someone whose plan is already running has nothing to buy in the offer, so
  // the individual-plan buttons are withheld from them. Same test the Navbar
  // uses for its "active until" chip.
  const isSubscribed = isAuthenticated
    && user.subscription_status === 'active'
    && !!user.subscription_expiry_date
    && new Date(user.subscription_expiry_date).getTime() > Date.now();

  // While the offer is on, the price card, the group tiers and the "cost" row
  // of the comparison read their numbers from the server instead of the static
  // copy — otherwise the page would say 129 in one place and 96 in another.
  const ndGroupTiers = nd
    ? [nd.plans.group3, nd.plans.group5].filter(Boolean).map((g) => tnd.pricing.tier(g.seats, g.months, g.price, g.perSeat))
    : null;
  const ndGroupPct = nd
    ? Math.max(0, ...[nd.plans.group3, nd.plans.group5].filter(Boolean).map((g) => g.seatSavingPct))
    : 0;
  // The three price cards. During a priced offer the numbers come from the
  // server, so the page never quotes one price here and charges another.
  const tierCopy = t.value.tiers;
  const tiers = [
    {
      key: 'month',
      name: tierCopy.month.name,
      price: nd ? nd.plans.monthly : tierCopy.month.price,
      months: 1,
      days: 30,
    },
    {
      key: 'four',
      name: tierCopy.four.name,
      price: nd ? nd.plans.fourMonth.price : tierCopy.four.price,
      was: nd ? nd.plans.fourMonth.was : null,
      months: 4,
      days: 120,
    },
    {
      key: 'year',
      name: tierCopy.year.name,
      price: nd ? nd.plans.annual.price : tierCopy.year.price,
      was: nd ? nd.plans.annual.was : null,
      months: 12,
      days: 365,
    },
  ];
  // Row 0 is the cost row in both languages; the videos come right after it.
  const compareRows = [t.compare.rows[0], t.compare.videoRow, ...t.compare.rows.slice(1)];

  // Usernames ARE email addresses on this platform, so greeting someone by
  // `user.username` printed "Welcome back, alshraky3@gmail.com" across the
  // hero. Take the local part, and only its first word, exactly as the study
  // hub already does.
  const displayName = user?.username
    ? String(user.username).split('@')[0].split(/[ _.]/).filter(Boolean)[0] || ''
    : '';

  // `placement` differentiates the signup CTAs (hero / tracks cards / price
  // card / CTA band / mobile bar), which previously all fired the exact same
  // event with the exact same payload — making it impossible to tell which
  // one converts.
  const trackSignupClick = (placement) => {
    // Signing up from any other button is not the Android offer's return trip.
    clearAndroidReturn();
    trackFunnel('landing_cta_signup_click', { placement });
  };

  const handleLogin = () => {
    clearAndroidReturn();
    safeTrack('landing_cta_login_click', { section: 'landing' });
    navigate('/login');
  };

  const handleContinue = () => {
    safeTrack('landing_cta_continue_click', { section: 'landing' });
    navigate('/quizs');
  };

  const handleLogout = async () => {
    safeTrack('landing_cta_logout_click', { section: 'landing' });
    await logout();
  };

  return (
    <>
      {/* Explicit dir: index.css sets body{direction:ltr}, which would cancel
          the documentElement dir for everything inside. */}
      <div className={`landing-body${nd || gm ? ' has-nd' : ''}`} dir={dir} lang={lang}>
        {nd ? <WhiteFridayStrip offer={nd.offer} plans={nd.plans} /> : gm && <GoldenStrip offer={gm.offer} />}
        <header className="landing-topbar">
          <a className="landing-brand" href="#exams">{t.topbar.exams}</a>
          <div className="landing-topbar-actions">
            {/* The landing page has its own topbar (no navbar on "/"), so the
                language switch has to live here too — it is the first thing a
                visitor in the wrong language needs. */}
            <ThemeToggle variant="dark" />
            <LanguageToggle compact variant="dark" />
            {isAuthenticated ? (
              <button className="btn ghost topbar-btn" onClick={handleContinue}>
                {t.topbar.account}
              </button>
            ) : (
              <>
                <button className="btn ghost topbar-btn" onClick={handleLogin}>
                  {t.topbar.login}
                </button>
                {/* A visitor who scrolls back to the top should not have to
                    scroll down again to find a way in. Hidden on narrow
                    screens, where the fixed mobile bar already carries it. */}
                <Link
                  to="/signup"
                  className="btn primary topbar-btn topbar-cta"
                  onClick={() => trackSignupClick('topbar')}
                >
                  {t.topbar.signup}
                </Link>
              </>
            )}
          </div>
        </header>

        <section className="lx-hero">
          <div className="lx-wrap lx-hero-grid">
            <div className="lx-hero-copy">
              {/* The newest recall set: what most visitors from Telegram came for. */}
              {recallNewsLive() && (
                <Link
                  to={isAuthenticated ? '/quizs' : '/signup'}
                  className="lx-news"
                  onClick={isAuthenticated ? undefined : () => trackSignupClick('hero_new_set')}
                >
                  <mark>{tr.tag}</mark>
                  <span>{tr.title}</span>
                </Link>
              )}
              <Wordmark className="lx-name" />
              {isAuthenticated ? (
                <>
                  <h1>
                    {displayName
                      ? <>{t.heroReturning.titlePrefix}<bdi>{displayName}</bdi></>
                      : t.heroReturning.title}
                  </h1>
                  <p className="lx-lead">{t.heroReturning.body}</p>
                </>
              ) : (
                <>
                  <h1><span>{t.hero.nameTitle[0]}</span> <mark>{t.hero.nameTitle[1]}</mark></h1>
                  <p className="lx-lead">{t.hero.videoBody}</p>
                </>
              )}
              {/* Above the buttons on Android, where students can act on it. */}
              {onAndroid ? <AndroidTestersTeaser view={androidOffer.view} /> : null}
              <div className="lx-cta" ref={heroCta}>
                {isAuthenticated ? (
                  <>
                    <button className="btn lx-btn-white" onClick={handleContinue}>{t.heroReturning.primary}</button>
                    <button className="btn lx-btn-clear" onClick={handleLogout}>{t.heroReturning.secondary}</button>
                  </>
                ) : (
                  <>
                    <Link to="/signup" className="btn lx-btn-white" onClick={() => trackSignupClick('hero')}>
                      {t.tracks.start}
                      <Icon name="chevron-left" size={20} strokeWidth={3} className="lx-go" />
                    </Link>
                    <a className="btn lx-btn-clear" href="#lesson"><PlayMark size={16} />{t.hero.tryLesson}</a>
                  </>
                )}
              </div>
              {!isAuthenticated && <p className="lx-note">{t.hero.note}</p>}
              {!isAuthenticated && <ExamCountdown copy={t.hero.examCountdown} />}
              <nav className="lx-codes" aria-label={t.tracks.title}>
                {exams.map((e) => <Link key={e.key} to={e.page}>{e.code}</Link>)}
              </nav>
            </div>
            <BrandBook className="lx-book" />
          </div>
          <Ecg />
        </section>

        <div className="lx-wrap">
          <Scoreboard items={scores} lang={lang} />
        </div>

        {/* One lesson to try, before anything is asked of the visitor. */}
        <section className="lx-band lx-lesson" id="lesson" aria-labelledby="lesson-h">
          <div className="lx-wrap lx-lesson-grid">
            <div className="lx-head">
              <h2 id="lesson-h">{t.lesson.title}</h2>
              <p>{t.lesson.body}</p>
            </div>
            <HeroStage>
              <LessonDemo t={t.demo} showCta={!isAuthenticated} onCta={trackSignupClick} />
              <div className="lx-chip is-video" aria-hidden="true">
                <span className="lx-chip-play"><PlayMark size={18} /></span>
                <span>
                  <strong>{formatNumber(videoTotal, lang)} {t.stats.videos}</strong>
                  <i className="lx-chip-bar" />
                </span>
              </div>
              <div className="lx-chip is-free" aria-hidden="true">
                <span className="lx-chip-tick"><Icon name="check" size={16} strokeWidth={3} /></span>
                <strong>{t.hero.freeTopic}</strong>
              </div>
            </HeroStage>
          </div>
        </section>

        {/* A live offer comes first: a visitor who arrives for the occasion
            should not have to scroll past the product pitch to find it.
            Golden Months gives way to a priced offer if both were ever live. */}
        {(nd || gm) && (
          <div className="lx-wrap lx-slot"><Suspense fallback={null}>
            {nd ? (
              <WhiteFridaySection
                offer={nd.offer}
                plans={nd.plans}
                isAuthenticated={isAuthenticated}
                isSubscribed={isSubscribed}
                onCta={trackSignupClick}
              />
            ) : (
              <GoldenMonthsSection
                offer={gm.offer}
                plan={gm.plan}
                isAuthenticated={isAuthenticated}
                isSubscribed={isSubscribed}
                onCta={trackSignupClick}
              />
            )}
          </Suspense></div>
        )}

        {/* Each card preselects its track at signup and skips the picker there
            (see Signup.jsx): the click here already was that choice. */}
        <section className="lx-band" id="exams" aria-labelledby="exams-h">
          <div className="lx-wrap">
            <div className="lx-head is-center">
              <h2 id="exams-h">{t.tracks.title}</h2>
              <p>{t.tracks.body}</p>
            </div>
            <div className="lx-exams">
              {exams.map((e) => (
                <article key={e.key} className="lx-exam" data-exam={e.code}>
                  <span className="lx-exam-art" aria-hidden="true"><Icon name={EXAM_ICONS[e.code]} size={150} strokeWidth={1.4} /></span>
                  <h3><span className="lx-code">{e.code}</span> <span className="lx-field">{e.title}</span></h3>
                  <p className="lx-count">
                    {e.videos > 0 ? <PlayMark /> : <Icon name="help-circle" size={16} />}
                    {e.videos > 0 ? t.tracks.videos(formatNumber(e.videos, lang)) : t.tracks.noVideos}
                  </p>
                  <p className="lx-exam-desc">{e.desc}</p>
                  <div className="lx-exam-foot">
                    {!isAuthenticated && (
                      <Link
                        to={`/signup?track=${e.key}`}
                        className="btn lx-btn-white"
                        aria-label={t.tracks.cardCta(e.title)}
                        onClick={() => trackSignupClick(`tracks_${e.key}`)}
                      >
                        {t.tracks.start}
                      </Link>
                    )}
                    <Link to={e.page} className="lx-link" aria-label={`${t.tracks.aboutExam} ${e.code}`}>{t.tracks.aboutExam}</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <TopicMarquee exams={exams} />
        </section>

        <section className="lx-band lx-white" aria-labelledby="how-h">
          <div className="lx-wrap">
            <div className="lx-head is-center">
              <h2 id="how-h">{t.how.title}</h2>
            </div>
            <HowItWorks t={t.how} topics={exams[0].specialties.map((sp) => sp.name)} lang={lang} />
          </div>
        </section>

        {/* Navy means video, here and in the app. */}
        <section className="lx-band lx-navy" aria-labelledby="topics-h">
          <div className="lx-wrap">
            <div className="lx-head">
              <h2 id="topics-h">{t.topics.title}</h2>
              <p>{t.topics.body}</p>
            </div>
            <TopicBoard exams={exams} t={t.topics} lang={lang} isAuthenticated={isAuthenticated} onCta={trackSignupClick} />
            <ul className="lx-feats">
              {t.topics.features.map((f) => (
                <li key={f.title}>
                  <span aria-hidden="true"><Icon name={f.icon} size={24} /></span>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="lx-band" aria-labelledby="inside-h">
          <div className="lx-wrap">
            <div className="lx-head">
              <h2 id="inside-h">{t.inside.title}</h2>
              {liveStats?.contentUpdatedAt && <p>{t.hero.liveUpdated(formatDate(liveStats.contentUpdatedAt, lang))}</p>}
            </div>
            <RecallAnnouncement />
            <div className="lx-bento">
              {/* Yellow means the exam's own words: that is what a recall is. */}
              <div className="lx-tile is-recalls">
                <div>
                  <h3>{t.inside.recalls}</h3>
                  <p>{t.inside.recallsDesc}</p>
                  <Link to="/past-papers" className="lx-link">{t.inside.recallsLink}</Link>
                </div>
                <div className="lx-slips" aria-hidden="true">
                  <span><i /><i /><i /></span>
                  <span><i /><i /><i /></span>
                  <span><i /><i /><i /></span>
                </div>
              </div>
              <div className="lx-tile is-bank">
                <h3>{t.inside.bank}</h3>
                <p>{t.inside.bankDesc}</p>
                <ul className="lx-modes">
                  {t.inside.bankChips.map((chip) => <li key={chip}>{chip}</li>)}
                </ul>
                <Link to="/questions" className="lx-link">{t.inside.bankLink}</Link>
              </div>
              <div className="lx-tile is-decks">
                <span className="lx-tile-icon" aria-hidden="true"><Icon name="book-open" size={28} /></span>
                <h3>{t.inside.decks}</h3>
                <p>{t.inside.decksDesc}</p>
                <div className="lx-pages" aria-hidden="true"><span /><span /><span><i /><i /><i /><i /></span></div>
              </div>
              <div className="lx-tile is-mocks">
                <span className="lx-tile-icon" aria-hidden="true"><Icon name="clock" size={28} /></span>
                <h3>{t.inside.mocks}</h3>
                <p>{t.inside.mocksDesc}</p>
                {/* The exam's question grid: answered, marked for review, still to do. */}
                <div className="lx-grid-q" aria-hidden="true">
                  {Array.from({ length: 30 }, (_, i) => <i key={i} className={i === 6 || i === 15 ? 'is-flag' : i < 19 ? 'is-done' : undefined} />)}
                </div>
                <div className="lx-mocks">
                  {MOCK_EXAM_KEYS.map((key) => (
                    <Link key={key} to={`/mock-exam/${key}`} className="lx-link">{tm.promoTitle(MOCKS[key].exam)}</Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lx-band lx-white" aria-labelledby="explain-h">
          <div className="lx-wrap lx-explain">
            <div>
              <div className="lx-head">
                <h2 id="explain-h">{t.explain.title}</h2>
                <p>{t.explain.body}</p>
              </div>
              <dl className="lx-points">
                {t.explain.points.map((point) => (
                  <div key={point.title}>
                    <dt>{point.title}</dt>
                    <dd>{point.desc}</dd>
                  </div>
                ))}
              </dl>
              {!isAuthenticated && (
                <div className="lx-cta">
                  <Link to="/signup" className="btn primary" onClick={() => trackSignupClick('explain')}>{t.explain.cta}</Link>
                </div>
              )}
            </div>

            {/* A replica of the real explanation panel, down to the section
                labels. Like the panel in the app, the body stays English and LTR
                in both site languages: it is study material, not interface. */}
            <figure className="explain-sample">
              <figcaption className="explain-sample-head">
                <Icon name="lightbulb" size={16} />
                <span>{t.explain.sampleTitle}</span>
              </figcaption>
              <p className="explain-sample-stem" dir="ltr">{EXPLANATION_SAMPLE.stem}</p>
              <div className="explain-sample-body" dir="ltr">
                {EXPLANATION_SAMPLE.blocks.map((block) => (
                  <div key={block.label} className="explain-sample-block">
                    <strong>{block.label}</strong>
                    <ul>
                      {block.lines.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </figure>
          </div>
        </section>

        <section className="lx-band" aria-labelledby="compare-h">
          <div className="lx-wrap">
            <div className="lx-head">
              <h2 id="compare-h">{t.compare.title}</h2>
            </div>
            <table className="lx-compare">
              <thead>
                <tr>
                  <td />
                  <th scope="col">{t.compare.colSqb}</th>
                  <th scope="col">{t.compare.colFiles}</th>
                  <th scope="col">{t.compare.colCourses}</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, rowIndex) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td className="is-sqb" data-label={t.compare.colSqb}>
                      {nd && rowIndex === 0 ? tnd.pricing.compareCost(nd.plans.annual.price) : row.sqb}
                    </td>
                    <td data-label={t.compare.colFiles}>{row.files}</td>
                    <td data-label={t.compare.colCourses}>{row.courses}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!isAuthenticated && (
              <div className="lx-cta">
                <Link to="/signup" className="btn primary" onClick={() => trackSignupClick('compare')}>{t.compare.cta}</Link>
              </div>
            )}
          </div>
        </section>

        <section className="lx-band lx-tint" aria-labelledby="price-h">
          <div className="lx-wrap">
            <div className="lx-head is-center">
              <h2 id="price-h">{t.value.payOnce}</h2>
              <p>{t.value.payOnceBody}</p>
            </div>

            <ul className="lx-tiers" aria-label={t.value.priceCardLabel}>
              {tiers.map((tier) => (
                <li key={tier.key} className={tier.key === 'year' ? 'lx-tier is-best' : 'lx-tier'}>
                  {tier.key === 'year' && <span className="lx-best">{tierCopy.best}</span>}
                  <h3>{tier.name}</h3>
                  <p className="lx-amount"><strong>{tier.price}</strong> {tierCopy.unit}</p>
                  <p className="lx-tier-note">{tierCopy.perDay(Number(tier.price) / tier.days)}</p>
                  {/* Arithmetic on the prices shown, not a claimed former price. */}
                  <p className="lx-save">
                    {tier.months > 1
                      ? tierCopy.save(Number(tiers[0].price) * tier.months - Number(tier.price))
                      : tierCopy.month.note}
                  </p>
                  {tier.was && <p className="lx-was">{tierCopy.was} <s>{tier.was}</s></p>}
                  <ul className="lx-perks">
                    {t.value.perks.map((perk) => (
                      <li key={perk}><Icon name="check" size={17} strokeWidth={3} aria-hidden="true" />{perk}</li>
                    ))}
                  </ul>
                  <Link to="/signup" className="btn primary" onClick={() => trackSignupClick('price_card')}>{t.tracks.start}</Link>
                </li>
              ))}
            </ul>
            <p className="lx-note lx-price-note">{t.value.note}</p>

            {SHOW_GROUP_PLANS && (
              <aside className="lx-price-card lx-group" aria-label={t.value.group.title}>
                <h3>{t.value.group.title}</h3>
                <p>{nd && ndGroupPct > 0 ? tnd.pricing.groupBadge(ndGroupPct) : t.value.group.badge}</p>
                <p>{t.value.group.body}</p>
                <ul className="lx-plans">
                  {(ndGroupTiers && ndGroupTiers.length ? ndGroupTiers : t.value.group.tiers).map((tier) => (
                    <li key={tier.label}><strong>{tier.price}</strong> {tier.label} ({tier.each})</li>
                  ))}
                </ul>
                <Link to="/groups" className="btn primary">{t.value.group.cta}</Link>
              </aside>
            )}
          </div>
        </section>

        {/* Android testers offer (draws nothing while the API has it off) and
            the Telegram channels: for someone not ready to sign up yet. */}
        <div className="lx-wrap lx-slot">
          <Suspense fallback={null}><AndroidTestersSection offer={androidOffer} /></Suspense>
          <TelegramCard />
        </div>

        <section className="lx-band lx-close" aria-labelledby="close-h">
          <div className="lx-wrap">
            <h2 id="close-h">{isAuthenticated ? t.ctaBand.returning.title : t.start.title}</h2>
            {isAuthenticated ? (
              <p>{t.ctaBand.returning.body}</p>
            ) : (
              <ol className="lx-steps">
                {t.start.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            )}
            <div className="lx-cta">
              {isAuthenticated ? (
                <button className="btn lx-btn-white" onClick={handleContinue}>{t.ctaBand.returning.primary}</button>
              ) : (
                <>
                  <Link to="/signup" className="btn lx-btn-white" onClick={() => trackSignupClick('cta_band')}>
                    {t.ctaBand.visitor.primary}
                  </Link>
                  <button className="btn lx-btn-clear" onClick={handleLogin}>{t.ctaBand.visitor.secondary}</button>
                </>
              )}
            </div>
            {!isAuthenticated && <p className="lx-note">{t.ctaBand.visitor.note}</p>}
          </div>
          <Ecg />
        </section>

        <div className={heroCtaGone ? 'mobile-cta is-on' : 'mobile-cta'}>
          {isAuthenticated ? (
            <button className="btn primary" onClick={handleContinue}>{t.mobileCta.continue}</button>
          ) : (
            <Link to="/signup" className="btn primary" onClick={() => trackSignupClick('mobile_bar')}>{t.mobileCta.tryFree}</Link>
          )}
        </div>

        {/* Floating, dismissible install banner (mobile only — it already
            returns null on desktop, so this is the "nudge, not a section"
            for every screen size). The full animated walkthrough now lives on
            /faq for whoever wants the step-by-step version. */}
        <InstallPrompt />
      </div>
    </>
  );
};

export default Landing;
