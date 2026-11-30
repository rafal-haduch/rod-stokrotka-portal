import Link from 'next/link';

import { ROUTES } from '@/config/routes';

import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';

export default function ContactInfoSection() {
    return (
        <SectionForInformation ariaLabelledBy="contact-and-questions-title">
            <h2 id="contact-and-questions-title" className="h3">
                Kontakt i pytania
            </h2>
            <p>
                Jeżeli mają Państwo jakiekolwiek pytania i potrzebują się skontaktować z zarządem
                Stowarzyszenia Ogrodowego Stokrotka Sanok, to najlepszą formą jest napisanie
                wiadomości przez formularz kontaktowy na stronie{' '}
                <Link href={ROUTES.CONTACT.path} className="link-context">
                    {ROUTES.CONTACT.label}
                </Link>{' '}
                lub w przypadku pilnych spraw bezpośrednio z Prezesem Stowarzyszenia Ogrodowego.
            </p>
        </SectionForInformation>
    );
}
