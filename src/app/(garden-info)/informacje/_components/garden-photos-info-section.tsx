import Link from 'next/link';

import { ROUTES } from '@/config/routes';
import { EMAIL } from '@/data/contact';

import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';

export default function GardenPhotosInfoSection() {
    return (
        <SectionForInformation ariaLabelledBy="garden-photos-title">
            <h2 id="garden-photos-title" className="h3">
                Prośba o podsyłanie zdjęć z naszego ogrodu
            </h2>
            <p>
                Zwracamy się z prośbą do naszych Działkowców, którzy chcą aby zdjęcia ogrodu
                znalazły się na stronie, o przesłanie ich. Zostaną one zamieszczone na stronie{' '}
                <Link href={ROUTES.GALLERY.path} className="link-context">
                    {ROUTES.GALLERY.label}
                </Link>
                . Przesyłać zdjęcia można w dowolnej chwili. Najlepiej bezpośrednio do
                administratora strony, lub poprzez grupę WhatsApp, bądź na adres e-mail
                stowarzyszenia: <span className="font-bold">{EMAIL}</span>.
            </p>
        </SectionForInformation>
    );
}
