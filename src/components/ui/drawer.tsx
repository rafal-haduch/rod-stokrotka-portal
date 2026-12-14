'use client';

import { cn } from '@/lib/cn';
import Dialog, { DialogSharedProps } from '@/components/ui/dialog';

type DrawerSide = 'top' | 'bottom' | 'left' | 'right';
type DrawerAnimationDuration = 'slow' | 'medium' | 'fast' | 'instant';

const placements: Record<DrawerSide, string> = {
    left: 'justify-start',
    right: 'justify-end',
    top: 'items-start',
    bottom: 'items-end',
};
const closedTransforms: Record<DrawerSide, string> = {
    left: '-translate-x-full',
    right: 'translate-x-full',
    top: '-translate-y-full',
    bottom: 'translate-y-full',
};
const durations: Record<DrawerAnimationDuration, string> = {
    slow: 'duration-700',
    medium: 'duration-300',
    fast: 'duration-150',
    instant: 'duration-0',
};
const durationMs: Record<DrawerAnimationDuration, number> = {
    slow: 700,
    medium: 300,
    fast: 150,
    instant: 0,
};

interface DrawerProps extends DialogSharedProps {
    side?: DrawerSide;
    animation?: boolean;
    animationDuration?: DrawerAnimationDuration;
}

/** Edge panel with controlled visibility and an exit transition before unmount. */
export default function Drawer({
    side = 'right',
    animation = true,
    animationDuration = 'medium',
    // --- DialogSharedProps ---
    isOpen,
    onClose,
    lockScroll = false,
    showOverlay = false,
    closeOnOverlayClick = false,
    closeOnEscape = false,
    showCloseButton = false,
    wrapperClassName,
    panelClassName,
    panelHTMLAttributes,
    children,
    ...rest
}: DrawerProps) {
    return (
        <Dialog
            {...rest}
            isOpen={isOpen}
            onClose={onClose}
            panelHTMLAttributes={{
                role: 'dialog',
                'aria-modal': true,
                ...panelHTMLAttributes,
            }}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            showCloseButton={showCloseButton}
            preserveOnClose={animation}
            enterFromClassName={animation ? closedTransforms[side] : ''}
            exitDurationMs={animation ? durationMs[animationDuration] : 0}
            wrapperClassName={cn('flex h-full', placements[side], wrapperClassName)}
            panelClassName={cn(
                'bg-transition p-0 md:p-0 lg:p-0 h-fit w-fit min-w-0 transition-transform',
                animation && durations[animationDuration],
                animation && !isOpen && closedTransforms[side],
                panelClassName
            )}
        >
            {children}
        </Dialog>
    );
}
