import SectionForInformation from '@/app/(garden-info)/informacje/_components/section-for-information';

export default function GeneralMeetingInfoSection() {
    return (
        <SectionForInformation ariaLabelledBy="general-meeting-title">
            <h2 id="general-meeting-title" className="h3">
                Walne zebrania
            </h2>
            <p>
                Corocznie na początku sezonu (zazwyczaj początek maja) odbywa się spotkanie
                wszystkich Członków stowarzyszenia Ogrodowego "Stokrotka" w Sanoku. Obecność jest
                obowiązkowa. Omawiane są tam bieżące sprawy, planowane inwestycje, dyskusje o
                ogrodzie oraz propozycje działkowców.
            </p>
        </SectionForInformation>
    );
}
