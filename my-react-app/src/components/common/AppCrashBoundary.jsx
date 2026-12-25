import React from 'react';
import { reportRenderError } from '../../utils/errorTracking.js';
import { isStaleChunkError, reloadOnceForStaleChunk } from '../../utils/staleChunkReload.js';
import './ErrorScreens.css';

/**
 * The last net, outside the router and every provider: without it a throw in one
 * of those leaves a white page. Route errors are still ErrorBoundary.jsx's job.
 *
 * It cannot rely on the language context (that may be what broke), so it says
 * the same thing in both languages. `quiet` is for extras such as analytics:
 * they vanish and the page stays.
 */
export default class AppCrashBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { failed: false };
    }

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error, info) {
        if (isStaleChunkError(error?.message) && reloadOnceForStaleChunk()) return;
        reportRenderError(error, info);
    }

    render() {
        if (!this.state.failed) return this.props.children;
        if (this.props.quiet) return null;
        return (
            <div className="errscreen">
                <div className="errscreen-card" role="alert">
                    <h1 lang="ar" dir="auto">حدث خطأ غير متوقع</h1>
                    <p lang="ar" dir="auto">أعد تحميل الصفحة وحاول مرة أخرى.</p>
                    <p lang="en" dir="auto">Something went wrong. Please reload the page and try again.</p>
                    <div className="errscreen-actions">
                        <button
                            type="button"
                            className="errscreen-btn errscreen-btn--primary"
                            onClick={() => window.location.reload()}
                        >
                            <span lang="ar" dir="auto">إعادة المحاولة</span>
                            <span aria-hidden="true"> · </span>
                            <span lang="en" dir="auto">Try again</span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }
}
