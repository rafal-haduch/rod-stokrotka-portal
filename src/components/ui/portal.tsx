'use client';

import { createPortal } from 'react-dom';
import { ReactNode, useEffect, useRef, useState } from 'react';

//REVIEW: Przeniesc do layout?

interface PortalProps {
    children: ReactNode;
    onMount?: () => void;
}

/**
 * Renders children outside the normal React tree directly into document.body.
 *
 * Used for UI elements that must escape parent stacking/overflow contexts
 * such as modals, dialogs, tooltips, dropdowns or popovers.
 *
 * Prevents issues with z-index, overflow:hidden and scroll containers.
 * Waits for client mount to avoid SSR hydration mismatch.
 */
export default function Portal({ children, onMount }: PortalProps) {
    const [mounted, setMounted] = useState(false);
    const onMountRef = useRef(onMount);
    onMountRef.current = onMount;

    useEffect(() => {
        setMounted(true);
        onMountRef.current?.();
    }, []);

    if (!mounted) return null;

    return createPortal(children, document.body);
}
