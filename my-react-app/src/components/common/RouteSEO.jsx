import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from './SEO.jsx';

// The titles and descriptions of every public page (and the guide texts behind
// them) are a third of the app's code, and the first page already has its own in
// the HTML. So they load once that page is up, or at once on a move to another.
let getSeoConfig = null;
const load = () => import('../../seo/siteMetadata.js').then((m) => { getSeoConfig = m.getSeoConfig; });

const RouteSEO = () => {
    const { pathname } = useLocation();
    const first = useRef(pathname);
    const [, setReady] = useState(Boolean(getSeoConfig));

    useEffect(() => {
        if (getSeoConfig) return undefined;
        let live = true;
        // A failed load leaves the title as it was; the next move tries again.
        const run = () => load().then(() => { if (live) setReady(true); }, () => {});
        if (pathname !== first.current || window.history.state?.idx > 0) {
            run();
            return () => { live = false; };
        }
        const timer = setTimeout(run, 3000);
        return () => { live = false; clearTimeout(timer); };
    }, [pathname]);

    // getSeoConfig reads the language out of the path itself: /en/x is the
    // English document, so its canonical, hreflang set and og:locale are a
    // property of the URL, not of whatever the toggle last said.
    return getSeoConfig ? <SEO route {...getSeoConfig(pathname)} /> : null;
};

export default RouteSEO;
