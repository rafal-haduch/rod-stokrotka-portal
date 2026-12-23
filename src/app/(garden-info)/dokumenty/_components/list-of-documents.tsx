import Link from 'next/link';
import { DownloadIcon, ExternalLinkIcon, FileTextIcon } from 'lucide-react';

import { DownloadableDocument } from '@/content/documents';
import { NotFoundContent } from '@/components/layout/not-found-content';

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
                            <FileTextIcon
                                size={32}
                                color="var(--background-brand-secondary-accent)"
                            />
                            {item.title}
                        </a>
                        {/* Desktop View */}
                        <div className="hidden w-full gap-8 sm:flex sm:justify-between md:gap-12 lg:gap-16">
                            <div className="flex items-center gap-1">
                                <FileTextIcon
                                    size={32}
                                    color="var(--background-brand-secondary-accent)"
                                />
                                {item.title}
                            </div>
                            <div className="flex gap-4">
                                <Link
                                    href={item.href}
                                    target="_blank"
                                    className="btn btn-lg btn-outline hidden md:flex"
                                >
                                    <ExternalLinkIcon />
                                    Otwórz
                                </Link>
                                <Link
                                    href={item.href}
                                    download
                                    className="btn btn-lg btn-outline hidden md:flex"
                                >
                                    <DownloadIcon />
                                    Pobierz
                                </Link>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
