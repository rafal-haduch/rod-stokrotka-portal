'use client';

import React, { useEffect, useState } from 'react';
import { XIcon } from 'lucide-react';

import { cn } from '@/lib/cn';
import { useEscapeKey } from '@/hooks/use-escape-key';
import { useScrollLock } from '@/hooks/use-scroll-lock';
import Portal from '@/components/ui/portal';

type PanelAttributes = Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;

export interface OverlayPanelSharedProps {
    /** Whether the panel is open. Keep animated drawers mounted while they close. */
    isOpen: boolean;
    /** Called when the user requests dismissal; the parent must update `isOpen`. */
    onClose: () => void;
    children: React.ReactNode;
    /** Attributes applied to the visible panel, including ARIA naming attributes. */
    panelHTMLAttributes?: PanelAttributes;
    /** Prevents document scrolling while the panel is open. */
    lockScroll?: boolean;
    /** Whether to render a backdrop behind the panel. */
    showOverlay?: boolean;
    /** Whether to show the built-in close button. */
    showCloseButton?: boolean;
    /** Closes the panel when its backdrop is clicked; requires `showOverlay`. */
    closeOnOverlayClick?: boolean;
    /** Closes the panel when Escape is pressed. */
    closeOnEscape?: boolean;
    overlayClassName?: string;
    rootPositionClassName?: string;
    wrapperClassName?: string;
    panelClassName?: string;
}

interface OverlayPanelProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    panelHTMLAttributes?: PanelAttributes;
    lockScroll: boolean;
    showOverlay: boolean;
    showCloseButton: boolean;
    closeOnOverlayClick: boolean;
    closeOnEscape: boolean;
    trapFocus: boolean;
    overlayClassName?: string;
    rootPositionClassName?: string;
    wrapperClassName?: string;
    panelClassName?: string;
    /** Keeps the panel mounted until its CSS transition finishes. */
    preserveOnClose: boolean;
    /** Starting style used for the opening transition. */
    enterFromClassName: string;
    /** Fallback exit duration in case the browser emits no transitionend event. */
    exitDurationMs: number;
}

/** Shared portal, backdrop, focus and panel mechanics for overlay patterns. */
export default function OverlayPanel({
    isOpen,
    onClose,
    children,
    panelHTMLAttributes,
    lockScroll,
    showOverlay,
    showCloseButton,
    closeOnOverlayClick,
    closeOnEscape,
    trapFocus,
    overlayClassName,
    rootPositionClassName,
    wrapperClassName,
    panelClassName,
    preserveOnClose,
    enterFromClassName,
    exitDurationMs,
}: OverlayPanelProps) {
    const [present, setPresent] = useState(isOpen);
    const [entered, setEntered] = useState(false);
    const [portalMounted, setPortalMounted] = useState(false);
    const panelRef = React.useRef<HTMLDivElement>(null);

    useEffect(() => {
        let frame = 0;
        let timeout: ReturnType<typeof setTimeout> | undefined;
        if (isOpen) {
            setPresent(true);
            frame = requestAnimationFrame(() => setEntered(true));
        } else {
            setEntered(false);
            if (preserveOnClose) timeout = setTimeout(() => setPresent(false), exitDurationMs + 50);
            else setPresent(false);
        }
        return () => {
            cancelAnimationFrame(frame);
            if (timeout) clearTimeout(timeout);
        };
    }, [isOpen, preserveOnClose, exitDurationMs]);

    useEscapeKey({ onEscape: onClose, enabled: isOpen && closeOnEscape });
    useScrollLock(lockScroll && isOpen);

    useEffect(() => {
        if (!isOpen || !trapFocus || !present || !portalMounted) return;

        const panel = panelRef.current;
        if (!panel) return;

        const previouslyFocused =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const focusableSelector =
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const getFocusableElements = () =>
            Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)).filter(
                (element) =>
                    !element.hasAttribute('hidden') &&
                    element.getAttribute('aria-hidden') !== 'true'
            );

        (getFocusableElements()[0] ?? panel).focus();

        const handleTabKey = (event: KeyboardEvent) => {
            if (event.key !== 'Tab') return;

            const focusableElements = getFocusableElements();
            if (focusableElements.length === 0) {
                event.preventDefault();
                panel.focus();
                return;
            }

            const first = focusableElements[0];
            const last = focusableElements[focusableElements.length - 1];
            if (
                event.shiftKey &&
                (document.activeElement === first || !panel.contains(document.activeElement))
            ) {
                event.preventDefault();
                last.focus();
            } else if (
                !event.shiftKey &&
                (document.activeElement === last || !panel.contains(document.activeElement))
            ) {
                event.preventDefault();
                first.focus();
            }
        };

        const handleFocusIn = (event: FocusEvent) => {
            if (event.target instanceof Node && !panel.contains(event.target)) {
                (getFocusableElements()[0] ?? panel).focus();
            }
        };

        document.addEventListener('keydown', handleTabKey);
        document.addEventListener('focusin', handleFocusIn);
        return () => {
            document.removeEventListener('keydown', handleTabKey);
            document.removeEventListener('focusin', handleFocusIn);
            if (previouslyFocused?.isConnected) previouslyFocused.focus();
        };
    }, [isOpen, trapFocus, present, portalMounted]);

    const { onTransitionEnd, ...attrs } = panelHTMLAttributes ?? {};
    const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
        onTransitionEnd?.(event);
        if (event.target === event.currentTarget && !isOpen && preserveOnClose) setPresent(false);
    };

    return (
        <Portal onMount={() => setPortalMounted(true)}>
            {present && (
                <>
                    {/* --- Root --- */}
                    <div className={cn('pointer-events-none fixed inset-0 z-100', rootPositionClassName)}>
                        {/* --- Overlay --- */}
                        {showOverlay && (
                            <div
                                aria-hidden="true"
                                onClick={closeOnOverlayClick && isOpen ? onClose : undefined}
                                className={cn(
                                    'pointer-events-auto absolute inset-0 bg-black/50',
                                    overlayClassName
                                )}
                            />
                        )}
                        {/* --- Wrapper --- */}
                        <div
                            className={cn('relative flex min-h-full overflow-x-hidden', wrapperClassName)}
                        >
                            {/* --- Panel --- */}
                            <div
                                {...attrs}
                                ref={panelRef}
                                tabIndex={trapFocus ? (attrs.tabIndex ?? -1) : attrs.tabIndex}
                                onTransitionEnd={handleTransitionEnd}
                                className={cn(
                                    'pointer-events-auto relative min-w-64 bg-white p-2 md:p-4 lg:p-6',
                                    isOpen && !entered && enterFromClassName,
                                    panelClassName
                                )}
                            >
                                {showCloseButton && (
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        aria-label="Zamknij panel"
                                        className="absolute top-4 right-4 z-10 cursor-pointer p-1"
                                    >
                                        <XIcon size={24} />
                                    </button>
                                )}
                                {children}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </Portal>
    );
}
