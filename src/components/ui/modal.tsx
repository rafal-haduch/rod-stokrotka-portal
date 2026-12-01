'use client';

import Dialog, { DialogSharedProps } from '@/components/ui/dialog';
import { cn } from '@/shared/utils/cn';

type ModalSize = 'extraSmall' | 'small' | 'medium' | 'large' | 'extraLarge' | 'full';

const modalSizeStyles: Record<ModalSize, string> = {
    extraSmall: 'max-w-sm',
    small: 'max-w-md',
    medium: 'max-w-xl',
    large: 'max-w-3xl',
    extraLarge: 'max-w-5xl',
    full: 'max-w-none w-[95vw] h-[95vh]',
};

interface ModalProps extends DialogSharedProps {
    /** Controls the modal panel's maximum width. Defaults to `lg`. */
    size?: ModalSize;
}

/**
 * Centered modal dialog built on top of {@link Dialog}.
 *
 * By default, it displays a backdrop and close button, closes on Escape,
 * and keeps the panel centered in the viewport. Clicking the backdrop does
 * not close it by default; configure the dismissal behavior with the
 * corresponding dialog props.
 */
export default function Modal({
    // --- DialogSharedProps ---
    open,
    onClose,
    wrapperClassName,
    panelClassName,
    panelHTMLAttributes,
    children,
    unmountOnExit = true,
    lockScroll = false,
    showOverlay = true,
    closeOnOverlayClick = false,
    closeOnEscape = true,
    showCloseButton = true,
    // --- ModalProps ---
    size = 'large',
}: ModalProps) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            panelHTMLAttributes={panelHTMLAttributes}
            unmountOnExit={unmountOnExit}
            lockScroll={lockScroll}
            showOverlay={showOverlay}
            closeOnOverlayClick={closeOnOverlayClick}
            closeOnEscape={closeOnEscape}
            showCloseButton={showCloseButton}
            wrapperClassName={cn(
                'flex min-h-full items-center justify-center p-4',
                wrapperClassName
            )}
            panelClassName={cn(
                'relative w-full rounded-2xl bg-white p-6 shadow-2xl',
                modalSizeStyles[size],
                panelClassName
            )}
        >
            {children}
        </Dialog>
    );
}
