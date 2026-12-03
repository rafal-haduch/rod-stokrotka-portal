import { UserRole } from '@prisma/client';
import NextAuth from 'next-auth';
import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
    interface User {
        id: string;
        role: UserRole;
    }

    interface Session {
        user: {
            id: number;
            role: UserRole;
        } & DefaultSession['user'];
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        id?: number;
        role?: UserRole;
    }
}
