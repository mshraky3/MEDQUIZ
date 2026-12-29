import React, { useContext, useEffect, useSyncExternalStore } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserContext } from '../../UserContext';
import Icon from './Icon.jsx';
import { useCommon, useLang } from '../../i18n';
import { freeRemaining, refreshFreeRemaining, subscribeFreeRemaining } from '../../utils/freeAllowance.js';
import './FreeAllowanceBanner.css';

/**
 * Slim banner showing how many free questions an account has left.
 *
 * Replaces TrialBanner, and is deliberately much less machinery: the old banner
 * ran a per-second countdown, an idle detector and a 20-second heartbeat,
 * because the trial was a budget of engaged time that only the client could
 * observe. An allowance is spent by answering questions, which the server
 * already sees, so this only has to display a number the server sends.
 *
 * It NEVER redirects. The old banner navigated to /subscribe when the clock hit
 * zero — that was the lockout, and the lockout is the thing the free tier
 * removes. Running out of questions means quizzes stop; the account, the
 * analytics and the free lessons stay open, so there is nowhere to send anyone.
 */
const FreeAllowanceBanner = () => {
  const { user, sessionToken } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();
  const t = useCommon();
  const { dir } = useLang();
  // Kept outside this component (utils/freeAllowance.js): RequireAuth, which
  // renders it, remounts on every navigation, and state here started over from
  // the sign-in copy each time.
  const remaining = useSyncExternalStore(subscribeFreeRemaining, () => freeRemaining(user));

  // null remaining = unlimited (paid, admin-created or grandfathered).
  const isFree = remaining !== null;
  const onPaywall = location.pathname.startsWith('/subscribe')
    || location.pathname.startsWith('/payment')
    || location.pathname.startsWith('/groups');

  // Ask the server on navigation, at most once per 20 seconds. A saved quiz
  // asks at once (QUIZ.jsx), so the number never lags behind the answers.
  useEffect(() => {
    refreshFreeRemaining(user, sessionToken);
  }, [user, sessionToken, location.pathname]);

  if (!isFree || onPaywall) return null;

  const usedUp = remaining <= 0;

  return (
    <div className={`allowance-banner${usedUp ? ' allowance-banner-spent' : ''}`} dir={dir} role="status">
      <span className="allowance-banner-text">
        <Icon name={usedUp ? 'lock' : 'help-circle'} size={16} />
        {usedUp ? t.freeAllowance.spent : t.freeAllowance.remaining(remaining)}
      </span>
      <button type="button" className="allowance-banner-cta" onClick={() => navigate('/subscribe?from=banner')}>
        {t.freeAllowance.cta}
      </button>
    </div>
  );
};

export default FreeAllowanceBanner;
