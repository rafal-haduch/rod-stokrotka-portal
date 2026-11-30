import { Download, ExternalLink, FileText } from 'lucide-react';

import { DownloadableDocument } from '@/content/documents';
import { NotFoundContent } from '@/components/layout/not-found-content';
import { CustomButton } from '@/components/ui/custom-button';

interface ListOfDocumentsProps {
    documents: ReadonlyArray<DownloadableDocument>;
}

export default function ListOfDocuments({ documents }: ListOfDocumentsProps) {
    if (documents.length === 0) return <NotFoundContent />;

    return (
        <div className="mx-auto flex justify-center pt-8">
            <ul className="space-y-8 text-lg sm:text-xl">
                {documents.map((item, i) => (
                    <li key={i}>
                        {/* Mobile View */}
                        <a
                            href={item.href}
                            download
                            className="flex w-fit items-center hover:underline sm:hidden"
                        >
                            <FileText size={32} color="var(--background-brand-secondary-accent)" />
                            {item.title}
                        </a>
                        {/* Desktop View */}
                        <div className="hidden w-full gap-8 sm:flex sm:justify-between md:gap-12 lg:gap-16">
                            <div className="flex items-center gap-1">
                                <FileText
                                    size={32}
                                    color="var(--background-brand-secondary-accent)"
                                />
                                {item.title}
                            </div>
                            <div className="flex gap-4">
                                <CustomButton
                                    href={item.href}
                                    external
                                    target="_blank"
                                    variant="outline"
                                    size="md"
                                    className="hidden md:flex"
                                >
                                    <ExternalLink />
                                    Otwórz
                                </CustomButton>
                                <CustomButton
                                    href={item.href}
                                    external
                                    download
                                    variant="outline"
                                    size="md"
                                    className="hidden sm:flex"
                                >
                                    <Download />
                                    Pobierz
                                </CustomButton>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
