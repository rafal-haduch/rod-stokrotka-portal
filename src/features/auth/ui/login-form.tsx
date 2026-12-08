'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { Eye, EyeOff, LogIn } from 'lucide-react';

import { ROUTES } from '@/config/routes';

import DecorativeLine from '@/components/layout/decorative-line';

export default function LoginForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const loginResult = await signIn('credentials', {
            redirect: false,
            login: login,
            password: password,
        });
        if (loginResult?.error) {
            if (loginResult.status >= 400 && loginResult.status < 500)
                setMessage('Nieprawidłowy login lub hasło!');
            else setMessage('Błąd logowania!');
        } else if (loginResult?.ok) {
            setMessage('');
            window.location.href = ROUTES.MY_ACCOUNT.path;
        }
    };

    return (
        <div className="from-surface-gradient-from to-surface-gradient-to border-surface-border mx-auto max-w-md rounded-xl border-3 bg-linear-to-br p-8 shadow-xl">
            <p
                id="sigh-in-title"
                className="text-surface-content font-display text-center text-6xl font-semibold"
            >
                Zaloguj Się
            </p>
            <DecorativeLine variant="forHeading" />

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Login */}
                <div>
                    <label htmlFor="login" className="text-surface-content text-xl">
                        Login
                    </label>
                    <input
                        type="text"
                        id="login"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                        required
                        className="input-form"
                    />
                </div>

                {/* Password */}
                <div>
                    <label htmlFor="password" className="text-surface-content text-xl">
                        Hasło
                    </label>
                    <div className="relative mt-1">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="input-form"
                        />
                        <button
                            type="button"
                            title={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-surface-content absolute inset-y-0 right-0 flex items-center px-3 hover:cursor-pointer"
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                    </div>
                </div>

                <div>
                    {/* Message placeholder */}
                    <div className="flex min-h-6 items-center justify-center">
                        {message && (
                            <p className="text-state-error text-center text-base">{message}</p>
                        )}
                    </div>

                    {/* Sign-in Button */}
                    <button
                        type="submit"
                        className="btn btn-xl btn-outline mx-auto"
                        onClick={() => setMessage('')}
                    >
                        Zaloguj <LogIn />
                    </button>
                </div>
            </form>
        </div>
    );
}
