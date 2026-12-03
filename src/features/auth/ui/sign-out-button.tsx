import { signOut } from 'next-auth/react';
import { LogOut } from 'lucide-react';

import { ROUTES } from '@/config/routes';
import { cn } from '@/shared/utils/cn';

interface SignOutButtonProps {
    variant?: 'primary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    hideIcon?: boolean;
    className?: string;
}

export default function SignOutButton({
    variant = 'primary',
    size = 'md',
    hideIcon = false,
    className,
}: SignOutButtonProps) {
    return (
        <button
            type="button"
            title="Wyloguj się"
            onClick={() => signOut({ callbackUrl: ROUTES.SIGN_IN.path })}
            className={cn('btn', `btn-${variant} btn-${size}`, className)}
        >
            Wyloguj się
            {!hideIcon && <LogOut />}
        </button>
    );
}
