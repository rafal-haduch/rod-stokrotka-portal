'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

import { cn } from '@/lib/cn';
import { useEscapeKey } from '@/hooks/use-escape-key';
import { useScrollLock } from '@/hooks/use-scroll-lock';
import Portal from '@/components/ui/portal';

type PanelAttributes = Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;

export interface DialogSharedProps {
    /** Controls visibility while mounted; use conditional rendering in the parent to mount/unmount the dialog. */
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    panelHTMLAttributes?: PanelAttributes;
    lockScroll?: boolean;
    showOverlay?: boolean;
    showCloseButton?: boolean;
    closeOnOverlayClick?: boolean;
    closeOnEscape?: boolean;
    overlayClassName?: string;
    rootPositionClassName?: string;
    wrapperClassName?: string;
    panelClassName?: string;
}

interface DialogProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    panelHTMLAttributes?: PanelAttributes;
    lockScroll: boolean;
    showOverlay: boolean;
    showCloseButton: boolean;
    closeOnOverlayClick: boolean;
    closeOnEscape: boolean;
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

/** Shared portal, overlay and panel mechanics. Semantic role belongs to each pattern. */
export default function Dialog({
    isOpen,
    onClose,
    children,
    panelHTMLAttributes,
    lockScroll,
    showOverlay,
    showCloseButton,
    closeOnOverlayClick,
    closeOnEscape,
    overlayClassName,
    rootPositionClassName,
    wrapperClassName,
    panelClassName,
    preserveOnClose,
    enterFromClassName,
    exitDurationMs,
}: DialogProps) {
    const [present, setPresent] = useState(isOpen);
    const [entered, setEntered] = useState(false);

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

    if (!present) return null;

    const { onTransitionEnd, ...attrs } = panelHTMLAttributes ?? {};
    const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
        onTransitionEnd?.(event);
        if (event.target === event.currentTarget && !isOpen && preserveOnClose) setPresent(false);
    };

    return (
        <Portal>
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
                <div className={cn('relative flex min-h-full overflow-x-hidden', wrapperClassName)}>
                    {/* --- Panel --- */}
                    <div
                        {...attrs}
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
                                <X size={24} />
                            </button>
                        )}
                        {children}
                    </div>
                </div>
            </div>
        </Portal>
    );
}
