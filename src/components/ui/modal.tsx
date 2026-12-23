'use client';

import { cn } from '@/lib/cn';
import OverlayPanel, { OverlayPanelSharedProps } from '@/components/ui/overlay-panel';

type ModalSize = 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge' | 'full';

const modalSizeStyles: Record<ModalSize, string> = {
    extraSmall: 'max-w-sm',
    small: 'max-w-md',
    medium: 'max-w-xl',
    large: 'max-w-3xl',
    extraLarge: 'max-w-5xl',
    full: 'w-[95vw] h-[95vh]',
};

type ModalProps = OverlayPanelSharedProps & {
    /** Controls the modal panel's maximum width. Defaults to `medium`. */
    size?: ModalSize;
    /** ID of text that describes the dialog. */
    ariaDescribedBy?: string;
} & (
        | {
              /** Accessible name when the dialog has no visible heading. */ ariaLabel: string;
              ariaLabelledBy?: never;
          }
        | {
              /** ID of the visible heading that names the dialog. */ ariaLabelledBy: string;
              ariaLabel?: never;
          }
    );

/**
 * Centered, modal dialog built on top of {@link OverlayPanel}.
 *
 * By default, it displays a backdrop and close button, closes on Escape,
 * and keeps the panel centered in the viewport. Clicking the backdrop
 * closes it by default. Provide `ariaLabel` or `ariaLabelledBy` so assistive
 * technology can identify the dialog.
 */
export default function Modal({
    size = 'medium',
    ariaLabel,
    ariaLabelledBy,
    ariaDescribedBy,
    // --- OverlayPanelSharedProps ---
    isOpen,
    onClose,
    wrapperClassName,
    panelClassName,
    panelHTMLAttributes,
    lockScroll = true,
    showOverlay = true,
    closeOnOverlayClick = false,
    closeOnEscape = true,
    showCloseButton = true,
    children,
}: ModalProps) {
    return (
        <OverlayPanel
            isOpen={isOpen}
            onClose={onClose}
            panelHTMLAttributes={{
                role: 'dialog',
                'aria-modal': true,
                'aria-label': ariaLabel,
                'aria-labelledby': ariaLabelledBy,
                'aria-describedby': ariaDescribedBy,
                ...panelHTMLAttributes,
            }}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            trapFocus
            showCloseButton={showCloseButton}
            wrapperClassName={cn(
                'flex min-h-full max-h-dvh items-start justify-center overflow-y-auto p-4',
                wrapperClassName
            )}
            panelClassName={cn(
                'relative my-auto w-full rounded-2xl bg-white p-6 shadow-2xl',
                modalSizeStyles[size],
                panelClassName
            )}
            preserveOnClose={false}
            enterFromClassName=""
            exitDurationMs={0}
        >
            {children}
        </OverlayPanel>
    );
}
