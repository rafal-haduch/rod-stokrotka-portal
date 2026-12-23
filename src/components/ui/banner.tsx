'use client';

import { cn } from '@/lib/cn';
import OverlayPanel, { OverlayPanelSharedProps } from '@/components/ui/overlay-panel';

type BannerPlacement = 'top' | 'bottom';
const placements: Record<BannerPlacement, string> = {
    top: 'items-start justify-center',
    bottom: 'items-end justify-center',
};
const shadows: Record<BannerPlacement, string> = {
    top: 'shadow-[0_10px_30px_rgba(0,0,0,0.05)]',
    bottom: 'shadow-[0_-10px_30px_rgba(0,0,0,0.05)]',
};

interface BannerProps extends OverlayPanelSharedProps {
    /** Viewport edge where the banner is positioned. */
    placement?: BannerPlacement;
}

/** Fixed-position panel attached to the top or bottom edge of the viewport. */
export default function Banner({
    placement = 'bottom',
    // --- OverlayPanelSharedProps ---
    isOpen,
    onClose,
    rootPositionClassName,
    wrapperClassName,
    panelClassName,
    overlayClassName,
    panelHTMLAttributes,
    children,
    lockScroll = false,
    showOverlay = false,
    closeOnOverlayClick = false,
    closeOnEscape = false,
    showCloseButton = true,
}: BannerProps) {
    return (
        <OverlayPanel
            isOpen={isOpen}
            onClose={onClose}
            rootPositionClassName={rootPositionClassName}
            overlayClassName={overlayClassName}
            panelHTMLAttributes={panelHTMLAttributes}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            trapFocus={false}
            showCloseButton={showCloseButton}
            wrapperClassName={cn(placements[placement], wrapperClassName)}
            panelClassName={cn(shadows[placement], panelClassName)}
            preserveOnClose={false}
            enterFromClassName={''}
            exitDurationMs={0}
        >
            {children}
        </OverlayPanel>
    );
}
