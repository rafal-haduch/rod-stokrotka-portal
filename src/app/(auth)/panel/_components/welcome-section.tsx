import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import DecorativeLine from '@/components/layout/decorative-line';

export default function WelcomeSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="welcome-title">
            <h1 id="welcome-title" className="h2">
                Informacje o panelu zarządzania
            </h1>
            <DecorativeLine variant="forHeading" />
            <div className="mx-auto flex max-w-4xl flex-col gap-8">
                <p>
                    W tym miejscu są dostępne zakładki przekierowywujące do poszczególnych paneli,
                    które umożliwiają zarządzanie treściami na stronie oraz danymi Stowarzyszenia
                    Ogrodowego ,,Stokrotka" w Sanoku w celu lepszego skoordynowania prowadzenia
                    ewidencji.
                </p>
                <p>
                    W panelach zarządzania zostały umieszczone opisy pomagające korzystać z nich. Po
                    najechaniu myszką (lub przytrzymaniu palcem na urządzeniach mobilnych) na ikonę
                    "i" <strong>pojawi się dodatkowa informacja/wskazówka</strong>.
                </p>
                <p>
                    <strong>Wszelkie kluczowe akcje są monitorowane</strong> pod kątem historii
                    dodawania, edytowania i usuwania aby zachować jak największą kontrolę nad
                    spójnością i integralnością oraz zabezpieczeniem przed niekontrolowanym
                    utraceniem danych.
                </p>
                <p>
                    Prosimy jednak o zachowanie ostrożności podczas wykonywania operacji.{' '}
                    <strong>Niektóre akcje może cofnąć jedynie administrator strony</strong> po ich
                    weryfikacji.
                </p>
                <p>
                    W przypadku jakichkolwiek wątpliwości, pytań lub napotkanych problemów
                    technicznych proszę skontaktować się z administratorem strony:{' '}
                    <strong>501 683 048</strong>
                </p>
            </div>
        </PageSection>
    );
}
