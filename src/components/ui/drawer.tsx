'use client';

import { cn } from '@/lib/cn';
import OverlayPanel, { OverlayPanelSharedProps } from '@/components/ui/overlay-panel';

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

interface DrawerProps extends OverlayPanelSharedProps {
    /** Declares the drawer as a modal dialog and traps focus inside while open. */
    modal?: boolean;
    /** Moves focus into the drawer and keeps Tab navigation inside while open. */
    trapFocus?: boolean;
    /** Edge from which the drawer enters. */
    side?: DrawerSide;
    /** Whether to animate the drawer entering and leaving. */
    animation?: boolean;
    /** Duration of the enter and exit transitions. */
    animationDuration?: DrawerAnimationDuration;
}

/** Edge panel with controlled visibility and an exit transition before unmount. */
export default function Drawer({
    side = 'right',
    modal = false,
    trapFocus = true,
    animation = true,
    animationDuration = 'medium',
    // --- OverlayPanelSharedProps ---
    isOpen,
    onClose,
    lockScroll = modal,
    showOverlay = modal,
    closeOnOverlayClick = modal,
    closeOnEscape = modal,
    showCloseButton = modal,
    wrapperClassName,
    panelClassName,
    panelHTMLAttributes,
    children,
    ...rest
}: DrawerProps) {
    return (
        <OverlayPanel
            {...rest}
            isOpen={isOpen}
            onClose={onClose}
            panelHTMLAttributes={{
                ...(modal ? { role: 'dialog', 'aria-modal': true } : {}),
                ...panelHTMLAttributes,
            }}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            trapFocus={trapFocus}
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
        </OverlayPanel>
    );
}
