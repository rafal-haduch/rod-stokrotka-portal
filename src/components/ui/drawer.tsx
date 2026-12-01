import { useEffect, useState } from 'react';

import { cn } from '@/shared/utils/cn';

import Dialog, { DialogSharedProps } from '@/components/ui/dialog';

type DrawerSize = 'small' | 'medium' | 'large' | 'full';

/** Viewport edge from which the drawer enters. */
type DrawerSide = 'top' | 'bottom' | 'left' | 'right';

type DrawerAnimationDuration = 'slow' | 'medium' | 'fast' | 'instant';

/** Alignment classes that position the drawer against its selected viewport edge. */
const drawerWrapperStyles: Record<DrawerSide, string> = {
    left: 'flex h-full justify-start',
    right: 'flex h-full justify-end',
    top: 'flex h-full items-start',
    bottom: 'flex h-full items-end',
};

/** Panel dimensions for each drawer side and size option. */
const drawerPanelSizeStyles: Record<DrawerSide, Record<DrawerSize, string>> = {
    left: {
        small: 'h-full w-72',
        medium: 'h-full w-96',
        large: 'h-full w-[32rem]',
        full: 'h-full w-screen',
    },
    right: {
        small: 'h-full w-72',
        medium: 'h-full w-96',
        large: 'h-full w-[32rem]',
        full: 'h-full w-screen',
    },
    top: {
        small: 'w-full h-48',
        medium: 'w-full h-72',
        large: 'w-full h-96',
        full: 'w-full h-screen',
    },
    bottom: {
        small: 'w-full h-48',
        medium: 'w-full h-72',
        large: 'w-full h-96',
        full: 'w-full h-screen',
    },
};

/** Translation classes for the open and closed states of each drawer side. */
const drawerAnimationStyles: Record<DrawerSide, { open: string; closed: string }> = {
    right: {
        open: 'translate-x-0',
        closed: 'translate-x-full',
    },
    left: {
        open: '-translate-x-0',
        closed: '-translate-x-full',
    },
    top: {
        open: 'translate-y-0',
        closed: '-translate-y-full',
    },
    bottom: {
        open: 'translate-y-0',
        closed: 'translate-y-full',
    },
};

/** Transition duration values in milliseconds for each animation preset. */
const drawerDurationStyles: Record<DrawerAnimationDuration, string> = {
    slow: '700ms',
    medium: '300ms',
    fast: '150ms',
    instant: '0ms',
};

interface DrawerProps extends DialogSharedProps {
    /** Controls the drawer panel's width or height, depending on its side. */
    size?: DrawerSize;

    /** Sets which viewport edge the drawer slides in from. */
    side?: DrawerSide;

    /**
     * Enables slide transitions when the drawer opens and closes.
     */
    animation?: boolean;

    /**
     * Sets the duration of the opening and closing transitions.
     */
    animationDuration?: DrawerAnimationDuration;
}

/**
 * A sliding panel built on top of {@link Dialog}.
 *
 * Configure which edge it opens from, its size, and whether slide animations
 * are enabled. It also supports the shared dialog options for overlays,
 * dismissal, scroll locking, panel attributes, and unmounting after close.
 * By default, the panel fills the viewport along the axis perpendicular to
 * its opening direction. Override that dimension with `panelClassName` when
 * needed (for example, `h-1/2 my-auto` for a partial-height side drawer or
 * `w-1/2 mx-auto` for a partial-width top or bottom drawer).
 */
export default function Drawer({
    // --- DialogSharedProps ---
    open,
    onClose,
    rootPositionClassName,
    wrapperClassName,
    panelClassName,
    panelHTMLAttributes,
    children,
    unmountOnExit = false,
    lockScroll = false,
    showOverlay = false,
    closeOnOverlayClick = false,
    closeOnEscape = false,
    showCloseButton = false,
    // --- DrawerProps ---
    side = 'right',
    size = 'large',
    animation = true,
    animationDuration = 'medium',
}: DrawerProps) {
    // Controls the slide animation independently from mounting.
    const [visible, setVisible] = useState(false);

    // Delay the visible state by one frame so the opening transition can start.
    useEffect(() => {
        if (open) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setVisible(false);

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setVisible(true);
                });
            });
        } else {
            setVisible(false);
        }
    }, [open]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            rootPositionClassName={rootPositionClassName}
            wrapperClassName={cn(drawerWrapperStyles[side], wrapperClassName)}
            panelClassName={cn(
                'relative bg-white transition-transform p-0 md:p-0 lg:p-0',
                drawerPanelSizeStyles[side][size],
                animation
                    ? visible
                        ? drawerAnimationStyles[side].open
                        : drawerAnimationStyles[side].closed
                    : '',
                drawerDurationStyles[animationDuration],
                panelClassName
            )}
            panelHTMLAttributes={{
                ...panelHTMLAttributes,
                style: {
                    ...panelHTMLAttributes?.style,
                    '--tw-duration': drawerDurationStyles[animationDuration],
                } as React.CSSProperties,
            }}
            unmountOnExit={unmountOnExit}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            showCloseButton={showCloseButton}
        >
            {children}
        </Dialog>
    );
}
