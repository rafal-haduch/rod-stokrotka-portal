import { AuthOptions, SessionStrategy } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcrypt';

import { prisma } from '@/shared/lib/prisma';

export const authOptions: AuthOptions = {
    session: {
        strategy: 'jwt' as SessionStrategy,
    },
    providers: [
        Credentials({
            credentials: { login: { type: 'text' }, password: { type: 'password' } },
            authorize: async (credentials) => {
                if (!credentials?.login || !credentials.password) return null;

                const user = await prisma.user.findUnique({
                    where: { login: credentials.login },
                });
                if (!user) return null;

                const correctPassword = await bcrypt.compare(
                    credentials.password,
                    user.passwordHash
                );
                if (!correctPassword) return null;

                return {
                    id: user.id.toString(),
                    name: user.name,
                    role: user.role,
                };
            },
        }),
    ],
    callbacks: {
        jwt: async ({ token, user }) => {
            if (user) {
                token.id = Number(user.id);
                token.role = user.role;
            }
            return token;
        },
        session: async ({ session, token }) => {
            if (typeof token.id !== 'number' || !token.role) {
                throw new Error('Required user data (id, role) missing from the token!');
            }
            session.user.id = token.id;
            session.user.role = token.role;
            return session;
        },
    },
};
