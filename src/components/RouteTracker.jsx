import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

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

/**
 * Emits gtag page_view events on client-side SPA route changes in production.
 * Skips the initial mount (handled by the root <head> Google tag) and local/dev hosts.
 */
const RouteTracker = () => {
    const location = useLocation();
    const currentPath = `${location.pathname}${location.search}`;
    const previousPathRef = useRef(currentPath);

    useEffect(() => {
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
    }, [currentPath]);

    return null;
};

export default RouteTracker;
