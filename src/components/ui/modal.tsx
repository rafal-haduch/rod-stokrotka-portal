'use client';

import { cn } from '@/lib/cn';
import Dialog, { DialogSharedProps } from '@/components/ui/dialog';

type ModalSize = 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge' | 'full';

const modalSizeStyles: Record<ModalSize, string> = {
    extraSmall: 'max-w-sm',
    small: 'max-w-md',
    medium: 'max-w-xl',
    large: 'max-w-3xl',
    extraLarge: 'max-w-5xl',
    full: 'w-[95vw] h-[95vh]',
};

interface ModalProps extends DialogSharedProps {
    /** Controls the modal panel's maximum width. Defaults to `lg`. */
    size?: ModalSize;
}

/**
 * Centered modal dialog built on top of {@link Dialog}.
 *
 * By default, it displays a backdrop and close button, closes on Escape,
 * and keeps the panel centered in the viewport. Clicking the backdrop
 * closes it by default; configure the dismissal behavior with the
 * corresponding dialog props. Prefer controlling its presence in the parent
 * and passing `isOpen={true}`; `isOpen` is also available for cases where the
 * modal should stay mounted while its visibility is controlled by the parent.
 */
export default function Modal({
    size = 'medium',
    // --- DialogSharedProps ---
    isOpen,
    onClose,
    wrapperClassName,
    panelClassName,
    panelHTMLAttributes,
    lockScroll = true,
    showOverlay = true,
    closeOnOverlayClick = true,
    closeOnEscape = true,
    showCloseButton = true,
    children,
}: ModalProps) {
    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            panelHTMLAttributes={{ role: 'dialog', 'aria-modal': true, ...panelHTMLAttributes }}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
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
        </Dialog>
    );
}
