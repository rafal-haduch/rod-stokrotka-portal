import AnimateOnView from '@/components/layout/animated-h2';
import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';

export default function SignInInfoSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.last} aria-labelledby="sign-in-info-title">
            <AnimateOnView className="h2-animate">
                <h2 id="sign-in-info-title">Jak się zalogować?</h2>
            </AnimateOnView>
            <div className="mx-auto max-w-xl space-y-4 text-justify">
                <p>
                    Logowanie jest dostępne wyłącznie dla członków Stowarzyszenia Ogrodowego
                    „Stokrotka” w Sanoku. Konta zakłada administrator strony. Login i hasło do
                    pierwszego logowania można uzyskać bezpośrednio u Prezesa Stowarzyszenia.
                </p>
                <p>
                    Po pierwszym zalogowaniu wyświetlą się instrukcje dalszego postępowania, np.
                    zmiana hasła. W razie utraty dostępu lub innych problemów prosimy o kontakt z
                    Prezesem lub administratorem strony.
                </p>
            </div>
        </PageSection>
    );
}
