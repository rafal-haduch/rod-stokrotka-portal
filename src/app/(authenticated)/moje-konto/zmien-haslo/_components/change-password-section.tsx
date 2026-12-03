import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';

import ChangePasswordForm from '@/app/(authenticated)/moje-konto/zmien-haslo/_components/change-password-form';

export default function ChangePasswordSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="change-password-title">
            <h1 id="change-password-title" className="h2">
                Zmień hasło
            </h1>
            <ChangePasswordForm />
        </PageSection>
    );
}
