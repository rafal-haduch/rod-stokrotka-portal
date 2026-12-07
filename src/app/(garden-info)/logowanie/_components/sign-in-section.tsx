import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import LoginForm from '@/features/user/ui/login-form';

export default function SignInSection() {
    return (
        <PageSection
            {...PAGE_SECTION_PRESETS.first}
            aria-labelledby="sigh-in-title"
            className="pt-18"
        >
            <h2 id="sign-in-title" className="sr-only">
                Zaloguj się
            </h2>
            <LoginForm />
        </PageSection>
    );
}
