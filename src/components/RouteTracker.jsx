import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_ORIGIN = 'https://www.tronix365.in';
const INDEXABLE_PATHS = new Set(['/', '/internship', '/apply']);

const LOCAL_HOSTNAMES = new Set([
    'localhost',
    '127.0.0.1',
    '0.0.0.0',
    '::1',
    '[::1]',
]);

const isTrackingDisabled = () => {
    if (import.meta.env.DEV || typeof window === 'undefined') {
        return true;
    }

    const { hostname } = window.location;
    return !hostname || LOCAL_HOSTNAMES.has(hostname) || hostname.endsWith('.local');
};

const syncCanonicalTags = (pathname) => {
    if (typeof document === 'undefined') {
        return;
    }

    const canonicalPath = INDEXABLE_PATHS.has(pathname) ? pathname : '/';
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
        canonicalLink.setAttribute('href', canonicalUrl);
    }

    const ogUrlMeta = document.querySelector('meta[property="og:url"]');
    if (ogUrlMeta) {
        ogUrlMeta.setAttribute('content', canonicalUrl);
    }
};

/**
 * Syncs canonical/og:url metadata and emits gtag page_view events on SPA route changes.
 * Skips the initial page_view (handled by the root <head> Google tag) and local/dev hosts.
 */
const RouteTracker = () => {
    const location = useLocation();
    const currentPath = `${location.pathname}${location.search}`;
    const previousPathRef = useRef(currentPath);

    useEffect(() => {
        syncCanonicalTags(location.pathname);

        if (currentPath === previousPathRef.current) {
            return;
        }

        previousPathRef.current = currentPath;

        if (isTrackingDisabled() || typeof window.gtag !== 'function') {
            return;
        }

        window.gtag('event', 'page_view', {
            page_path: currentPath,
            page_location: window.location.href,
            page_title: document.title,
        });
    }, [currentPath, location.pathname]);

    return null;
};

export default RouteTracker;
