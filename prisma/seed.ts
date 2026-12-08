import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const adminLogin = process.env.SEED_ADMIN_LOGIN!;
    const adminPassword = process.env.SEED_ADMIN_PASSWORD!;

    if (!adminLogin || !adminPassword) {
        throw new Error('Missing SEED_ADMIN_LOGIN or SEED_ADMIN_PASSWORD in .env');
    }

    const passwordHash = await bcrypt.hash(adminPassword, 10);

    await prisma.user.upsert({
        where: { login: adminLogin },
        update: {},
        create: {
            firstName: 'Rafał',
            lastName: 'Haduch',
            login: adminLogin,
            passwordHash,
            role: UserRole.ADMIN,
            memberSince: new Date(),
        },
    });

    const plots = [
        { number: '0', area: 346 },
        { number: '1', area: 380 },
        { number: '2', area: 478 },
        { number: '3', area: 389 },
        { number: '4', area: 424 },
        { number: '5', area: 395 },
        { number: '6', area: 390 },
        { number: '7', area: 400 },
        { number: '8', area: 415 },
        { number: '9', area: 380 },
        { number: '10', area: 365 },
        { number: '11', area: 398 },
        { number: '12', area: 400 },
        { number: '12A', area: 400 },
        // ...
    ];

    for (const plot of plots) {
        await prisma.plot.upsert({
            where: { number: plot.number },
            update: {},
            create: {
                number: plot.number,
                area: plot.area,
            },
        });
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
