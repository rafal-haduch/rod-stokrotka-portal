'use client';

import React from 'react';
import { Check, X } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { annualFeePaymentStatuses } from '@/content/annual-fee-payment-statuses';

export default function CurrentAnnualFeeStatusTable() {
    return (
        <>
            <table className="text-md table-border table-alternating-rows mx-auto mt-8 mb-4 w-full max-w-md table-fixed text-center">
                <thead className="bg-table-background-brand-head">
                    <tr>
                        <th className="px-3 py-2">Kod działki</th>
                        <th className="px-3 py-2">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {annualFeePaymentStatuses.map((item) => (
                        <tr key={item.id} className="hover:bg-table-background-brand-row-hover">
                            <td className="px-3 py-1">{item.id}</td>
                            <td
                                className={cn(
                                    'px-3 py-1',
                                    item.status === 'Opłacone' ? 'text-green-600' : 'text-red-600'
                                )}
                            >
                                {item.status === 'Opłacone' ? (
                                    <Check className="mx-auto" />
                                ) : (
                                    <X className="mx-auto" />
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}
