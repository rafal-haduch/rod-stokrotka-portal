import { CRUDModal } from '@/components/ui/crud-modal';
import Portal from '@/components/ui/portal';
import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { DetailsUser } from '@/features/user/ui/details-user/details-user';

interface Props {
    user: UserAccountDetails;
    onCloseModal: () => void;
}

export function ReadUserModal({ user, onCloseModal }: Props) {
    return (
        <Portal>
            <CRUDModal
                ariaLabel="Dane konta działkowca"
                titleCloseButton="Zamknij okno"
                onCloseModal={onCloseModal}
            >
                <DetailsUser userData={user} />
            </CRUDModal>
        </Portal>
    );
}
