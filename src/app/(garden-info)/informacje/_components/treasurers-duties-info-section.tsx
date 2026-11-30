import { treasurerDutySchedule } from '@/content/treasurers-duties';

import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';
import { INFORMATIONS_PAGE_SECTIONS } from '@/app/(garden-info)/informacje/page';

export default function TreasurersDutiesInfoSection() {
    return (
        <SectionForInformation
            id={INFORMATIONS_PAGE_SECTIONS.treasurersDuties}
            ariaLabelledBy="treasures-duties-title"
        >
            <h2 id="treasures-duties-title" className="h3">
                Dyżury skarbnika (działka 25) na {treasurerDutySchedule.year} rok
            </h2>
            <p>
                W związku ze zbliżającym się końcem sezonu działkowego w 2026 roku informujemy, że
                dyżury skarbnika nie będą już planowane. W przypadku konieczności uregulowania
                zaległych płatności gotówką, prosimy o indywidualne uzgodnienie terminu spotkania ze
                skarbnikiem.
            </p>
            <ul>
                {treasurerDutySchedule.appointments.map((item, i) => (
                    <li key={i}>
                        <span>
                            {item.dayOfMonth}.{treasurerDutySchedule.month} w godzinach:{' '}
                            {item.startTime}-{item.endTime}
                        </span>
                    </li>
                ))}
            </ul>
        </SectionForInformation>
    );
}
