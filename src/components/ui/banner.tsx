'use client';

import { cn } from '@/lib/cn';
import Dialog, { DialogSharedProps } from '@/components/ui/dialog';

type BannerPlacement = 'top' | 'bottom';
const placements: Record<BannerPlacement, string> = {
    top: 'items-start justify-center',
    bottom: 'items-end justify-center',
};
const shadows: Record<BannerPlacement, string> = {
    top: 'shadow-[0_10px_30px_rgba(0,0,0,0.05)]',
    bottom: 'shadow-[0_-10px_30px_rgba(0,0,0,0.05)]',
};

interface BannerProps extends DialogSharedProps {
    placement?: BannerPlacement;
}

/** Fixed edge banner. Use Toast for brief status messages and live announcements. */
export default function Banner({
    placement = 'bottom',
    // --- DialogSharedProps ---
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
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            rootPositionClassName={rootPositionClassName}
            overlayClassName={overlayClassName}
            panelHTMLAttributes={{ role: 'region', 'aria-modal': false, ...panelHTMLAttributes }}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            showCloseButton={showCloseButton}
            wrapperClassName={cn(placements[placement], wrapperClassName)}
            panelClassName={cn(shadows[placement], panelClassName)}
            preserveOnClose={false}
            enterFromClassName={''}
            exitDurationMs={0}
        >
            {children}
        </Dialog>
    );
}
