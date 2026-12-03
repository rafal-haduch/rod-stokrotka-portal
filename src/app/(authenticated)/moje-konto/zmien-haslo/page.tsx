import { SEO } from '@/config/seo';

import ChangePasswordSection from '@/app/(authenticated)/moje-konto/zmien-haslo/_components/change-password-section';

export const metadata = SEO.CHANGE_PASSWORD;

export default function ChangePasswordPage() {
    return <ChangePasswordSection />;
}
