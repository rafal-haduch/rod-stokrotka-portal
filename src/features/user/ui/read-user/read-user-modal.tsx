import Modal from '@/components/ui/modal';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { AccountDetails } from '@/features/user/ui/read-user/account-details';
import { CRUDModalType } from '@/types/crud-modal';

interface ReadUserModalProps {
    userAccount: UserAccountDetails;
    isOpen: boolean;
    onCloseModal: () => void;
    onUpdate: (type: CRUDModalType, user: UserAccountDetails) => void;
}

export function ReadUserModal({ userAccount, isOpen, onCloseModal, onUpdate }: ReadUserModalProps) {
    return (
        <Modal
            open={isOpen}
            onClose={onCloseModal}
            size="medium"
            lockScroll
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            <AccountDetails
                accountData={userAccount}
                onUpdate={() => onUpdate('update', userAccount)}
            />
        </Modal>
    );
}
