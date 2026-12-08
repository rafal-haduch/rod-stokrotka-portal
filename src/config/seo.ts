import { Metadata } from 'next';

import { RouteNames, ROUTES } from '@/config/routes';

type SeoPageKey = Exclude<RouteNames, 'HOME'>;

export const SEO = {
    ABOUT_US: {
        title: 'O nas',
        description: '...',
        alternates: {
            canonical: ROUTES.ABOUT_US.path,
        },
    },
    GARDEN_MAP: {
        title: 'Mapa ogrodu',
        description: '...',
        alternates: {
            canonical: ROUTES.GARDEN_MAP.path,
        },
    },
    GALLERY: {
        title: 'Galeria ogrodu',
        description: '...',
        alternates: {
            canonical: ROUTES.GALLERY.path,
        },
    },
    CONTACT: {
        title: 'Dane kontaktowe',
        description: '...',
        alternates: {
            canonical: ROUTES.CONTACT.path,
        },
    },
    GARDENING_GUIDE: {
        title: 'Porady ogrodowe',
        description: '...',
        alternates: {
            canonical: ROUTES.GARDENING_GUIDE.path,
        },
    },
    GOVERNANCE: {
        title: 'Władze stowrzyszenia',
        description: '...',
        alternates: {
            canonical: ROUTES.GOVERNANCE.path,
        },
    },
    DOCUMENTS: {
        title: 'Dokumenty',
        description: '...',
        alternates: {
            canonical: ROUTES.DOCUMENTS.path,
        },
    },
    FEES: {
        title: 'Opłaty',
        description: '...',
        alternates: {
            canonical: ROUTES.FEES.path,
        },
    },
    INFORMATIONS: {
        title: 'Informacje',
        description: '...',
        alternates: {
            canonical: ROUTES.INFORMATIONS.path,
        },
    },
    ANNOUNCEMENTS: {
        title: 'Ogłoszenia',
        description: '...',
        alternates: {
            canonical: ROUTES.ANNOUNCEMENTS.path,
        },
    },
    MEMORIES: {
        title: 'Wspomnienia',
        description: '...',
        alternates: {
            canonical: ROUTES.MEMORIES.path,
        },
    },
    INVESTMENTS: {
        title: 'Inwestycje',
        description: '...',
        alternates: {
            canonical: ROUTES.INVESTMENTS.path,
        },
    },
    PRIVACY_POLICY: {
        title: 'Polityka prywatności',
        description: '...',
        alternates: {
            canonical: ROUTES.PRIVACY_POLICY.path,
        },
    },
    SIGN_IN: {
        title: 'Logowanie',
        description: '...',
        alternates: {
            canonical: ROUTES.SIGN_IN.path,
        },
    },
    MY_ACCOUNT: { title: 'Moje konto', robots: { index: false, follow: false } },
    MY_PAYMENTS: { title: 'Moje płatności', robots: { index: false, follow: false } },
    CHANGE_PASSWORD: { title: 'Zmień hasło', robots: { index: false, follow: false } },
    PANEL: { title: 'Panel zarządzania', robots: { index: false, follow: false } },
    PANEL_DASHBOARD: { title: 'Podsumowanie', robots: { index: false, follow: false } },
    PANEL_USERS: { title: 'Działkowcy', robots: { index: false, follow: false } },
    PANEL_PLOTS: { title: 'Działki', robots: { index: false, follow: false } },
    PANEL_FEES: { title: 'Opłaty', robots: { index: false, follow: false } },
    PANEL_PAYMENTS: { title: 'Płatności', robots: { index: false, follow: false } },
    PANEL_DOCUMENTS: { title: 'Dokumenty', robots: { index: false, follow: false } },
} satisfies Record<SeoPageKey, Metadata>;
