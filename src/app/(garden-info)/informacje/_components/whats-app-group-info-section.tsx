import Link from 'next/link';

import { ROUTES } from '@/config/routes';

import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';

export default function WhatsAppGroupInfoSection() {
    return (
        <SectionForInformation ariaLabelledBy="whatsapp-group-title">
            <h2 id="whatsapp-group-title" className="h3">
                Nasza grupa na WhatsApp
            </h2>
            <p>
                Zapraszamy do naszej grupy społecznościowej na WhatsApp, ułatwiającej komunikację i
                integrację Działkowców. Aby dołączyć do niej należy posiadać aplikację{' '}
                <a
                    href="https://www.whatsapp.com/?lang=pl"
                    target="_blank"
                    className="link-context"
                >
                    WhatsApp
                </a>
                . W przypadku chęci dołączenia prosimy skontaktować się wybranym sposobem na stronie{' '}
                <Link href={ROUTES.CONTACT.path} className="link-context">
                    {ROUTES.CONTACT.label}
                </Link>{' '}
                lub bezpośrednio z zarządem stowarzyszenia bądź administratorem strony.
            </p>
        </SectionForInformation>
    );
}
