import { getMonthName } from '@/shared/utils/get-month-name';

import { wasteCollectionSchedule } from '@/content/waste-collection-schedule';

import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';

export default function WasteScheduleInfoSection() {
    const { year, dates } = wasteCollectionSchedule;
    const title = `Harmonogram wywozu odpadów komunalnych na ${year} rok`;

    return (
        <SectionForInformation ariaLabelledBy="waste-schedule-title">
            <h2 id="waste-schedule-title" className="h3">
                {title}
            </h2>
            {/*TODO: styles*/}
            <table className="max-w-2xl sm:table-fixed">
                <caption className="sr-only">{title}</caption>
                <thead>
                    <tr>
                        <th scope="col">Miesiąc</th>
                        <th scope="col">Mieszane</th>
                        <th scope="col">Segregowane</th>
                    </tr>
                </thead>
                <tbody>
                    {dates.map((item) => (
                        <tr key={item.month}>
                            <th scope="row">{getMonthName(item.month)}</th>
                            <td>{item.mixedWasteCollectionDays.join(', ')}</td>
                            <td>{item.sortedWasteCollectionDays.join(', ')}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </SectionForInformation>
    );
}
