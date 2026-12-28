import React from 'react';

import { formatPrice } from '@/utils/format-price-pln';

import { dataForFeeSchedule } from '@/content/fees';
import { MEMBERSHIP_FEE, RATE_PER_M2, WASTE_FEE } from '@/data/fee-rates';

export default function CurrentAnnualFeesTable() {
    return (
        <>
            <p className="text-foreground-muted text-center text-base md:hidden">
                Przesuń w bok aby zobaczyć całą tabelkę.
            </p>
            <div className="overflow-x-auto">
                <table className="text-md table-border table-alternating-rows-brand mx-auto mb-4 w-full max-w-2xl text-center">
                    <thead className="bg-table-background-brand-head">
                        <tr>
                            <th className="px-3 py-2">Nr działki</th>
                            <th className="px-3 py-2">Powierzchnia</th>
                            <th className="px-3 py-2">Kwota</th>
                            <th className="px-3 py-2">Nieczystości</th>
                            <th className="px-3 py-2">Składka członkowska</th>
                            <th className="px-3 py-2">Energia</th>
                            <th className="px-3 py-2">Całość</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dataForFeeSchedule.map((row) => {
                            const areaCost =
                                row.plotNumber === '60' ? 0 : row.plotArea * RATE_PER_M2;
                            const energy = row.electricityChargeAmount ?? 0;
                            const total =
                                row.plotNumber === '35'
                                    ? areaCost + WASTE_FEE + energy
                                    : areaCost + WASTE_FEE + MEMBERSHIP_FEE + energy;

                            return (
                                <tr
                                    key={row.id}
                                    className="hover:bg-table-background-brand-row-hover whitespace-nowrap"
                                >
                                    <td className="px-3 py-1">{row.plotNumber}</td>
                                    <td className="px-3 py-1">{row.plotArea} m²</td>
                                    <td className="px-3 py-1">{formatPrice(areaCost)}</td>
                                    <td className="px-3 py-1">{formatPrice(WASTE_FEE)}</td>
                                    <td className="px-3 py-1">{formatPrice(MEMBERSHIP_FEE)}</td>
                                    <td className="px-3 py-1">{formatPrice(energy)}</td>
                                    <td className="px-3 py-1 font-semibold">
                                        {formatPrice(total)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    );
}
