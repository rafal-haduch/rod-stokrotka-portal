import { ADDRESS, CONTACT_LINKS, EMAIL, PHONE } from '@/data/contact';
import { ASSOCIATION_NAME, associationRegistrationNumbers } from '@/data/association';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

export default function AssociationDetailsSection() {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.first} aria-labelledby="association-details-title">
            <AnimateOnView className="h2-animate">
                <h2 id="association-details-title">
                    Dane Stowarzyszenia Ogrodowego ,,Stokrotka" w Sanoku
                </h2>
            </AnimateOnView>
            {/* --- Basic data --- */}
            <div className="mx-auto mt-8 grid w-full max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <article className="surface-elevated-subtle border-surface-border rounded-xl border-2 p-5 sm:col-span-2 lg:col-span-3">
                    <h3 className="text-foreground-brand-secondary-accent mb-4 text-center text-lg font-semibold">
                        Dane podstawowe
                    </h3>
                    <dl className="grid gap-4 text-center sm:grid-cols-2">
                        <div className="min-w-0">
                            <dt className="text-sm opacity-75">Nazwa pełna</dt>
                            <dd className="mt-1 font-semibold uppercase">{ASSOCIATION_NAME}</dd>
                        </div>
                        <div>
                            <dt className="text-sm opacity-75">Forma prawna</dt>
                            <dd className="mt-1 font-semibold">STOWARZYSZENIE</dd>
                        </div>
                    </dl>
                </article>
                {/* --- Registration details --- */}
                <article className="surface-elevated-subtle border-surface-border rounded-xl border-2 p-5">
                    <h3 className="text-foreground-brand-secondary-accent mb-4 text-center text-lg font-semibold">
                        Dane rejestrowe
                    </h3>
                    <dl className="space-y-3">
                        {associationRegistrationNumbers.map((item) => (
                            <div
                                key={item.label}
                                className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-current/10 pb-2 last:border-0 last:pb-0"
                            >
                                <dt className="opacity-75">{item.label}</dt>
                                <dd className="font-semibold">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </article>
                {/* --- Address --- */}
                <address className="surface-elevated-subtle border-surface-border rounded-xl border-2 p-5 text-center not-italic">
                    <h3 className="text-foreground-brand-secondary-accent mb-4 text-lg font-semibold">
                        Adres siedziby
                    </h3>
                    <p className="mb-0 font-semibold">
                        {ADDRESS.street}
                        <br />
                        {ADDRESS.postalCode}, {ADDRESS.town}
                        <br />
                        Polska
                    </p>
                </address>
                {/* --- Contact data --- */}
                <address className="surface-elevated-subtle border-surface-border flex flex-col justify-center rounded-xl border-2 p-5 text-center not-italic">
                    <h3 className="text-foreground-brand-secondary-accent mb-4 text-lg font-semibold">
                        Kontakt
                    </h3>
                    <dl className="space-y-4">
                        <div>
                            <dt className="text-sm opacity-75">Numer telefonu</dt>
                            <dd className="mt-1 font-semibold">{PHONE.number}</dd>
                        </div>
                        <div className="min-w-0">
                            <dt className="text-sm opacity-75">Adres e-mail</dt>
                            <dd className="mt-1 font-semibold wrap-break-word">
                                <a
                                    href={CONTACT_LINKS.MAIL}
                                    className="underline decoration-transparent underline-offset-4 transition hover:decoration-current focus-visible:decoration-current"
                                >
                                    {EMAIL}
                                </a>
                            </dd>
                        </div>
                    </dl>
                </address>
            </div>
        </PageSection>
    );
}
