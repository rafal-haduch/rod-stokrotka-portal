'use client';

import { useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';

import { getTodayInWarsaw } from '@/utils/get-today-in-warsaw';

/**
 * Tracks an authenticated user's visit once per Warsaw calendar day.
 *
 * Checks localStorage before sending a POST request to the visit endpoint and
 * stores today's date only after a successful response. Keep this component in
 * the shared root layout to avoid remounts during navigation.
 *
 * The ref and localStorage provide client-side request throttling only; this
 * component does not enforce server-side rate limiting.
 */
export default function UserVisitTracker() {
    const { data: session, status } = useSession();
    const sent = useRef<string | null>(null);
    const userId = session?.user?.id;

    useEffect(() => {
        if (status !== 'authenticated' || userId == null) return;

        const today = getTodayInWarsaw();
        const userKey = String(userId);
        const visitKey = `${userKey}:${today}`;
        const storageKey = `user-visit:${userKey}`;

        if (sent.current === visitKey) return;

        try {
            if (window.localStorage.getItem(storageKey) === today) {
                sent.current = visitKey;
                return;
            }
        } catch {
            // If localStorage is unavailable, we will still attempt to call the API.
        }

        sent.current = visitKey;

        void fetch('/api/user/visit', { method: 'POST' })
            .then((response) => {
                if (!response.ok) {
                    if (sent.current === visitKey) sent.current = null;
                    return;
                }

                try {
                    window.localStorage.setItem(storageKey, today);
                } catch {
                    // The visit has been logged; lack of access to localStorage does not prevent operation.
                }
            })
            .catch(() => {
                if (sent.current === visitKey) sent.current = null;
            });
    }, [status, userId]);

    return null;
}
