import { formatPrice } from '@/utils/format-price-pln';

import { MEMBERSHIP_FEE, RATE_PER_M2, WASTE_FEE } from '@/data/fee-rates';

interface AnnualFeeItem {
    label: string;
    amount: string;
}

export const annualFeeItems: readonly AnnualFeeItem[] = [
    { label: 'Powierzchnia działki', amount: `${formatPrice(RATE_PER_M2)} / m²` },
    { label: 'Wywóz nieczystości', amount: `${formatPrice(WASTE_FEE)}` },
    { label: 'Składka członkowska', amount: `${formatPrice(MEMBERSHIP_FEE)}` },
    { label: 'Energia elektryczna', amount: 'według zużycia' },
];

export default function AnnualFeesTypesTable() {
    return (
        <table className="table-border table-alternating-rows-brand mx-auto mt-8 max-w-xl">
            <caption className="sr-only">
                Rodzaje opłat obowiązujących członków stowarzyszenia
            </caption>
            <thead className="bg-table-background-brand-head">
                <tr>
                    <th scope="col">Opłata</th>
                    <th scope="col">Kwota</th>
                </tr>
            </thead>
            <tbody>
                {annualFeeItems.map((item) => (
                    <tr key={item.label}>
                        <th scope="row">{item.label}</th>
                        <td>{item.amount}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
