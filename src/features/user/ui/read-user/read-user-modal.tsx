import { CRUDModalType } from '@/types/crud-modal';

import Modal from '@/components/ui/modal';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { AccountDetails } from '@/features/user/ui/read-user/account-details';

interface ReadUserModalProps {
    userAccount: UserAccountDetails;
    isOpen: boolean;
    onCloseModal: () => void;
    onUpdate: (type: CRUDModalType, user: UserAccountDetails) => void;
}

export function ReadUserModal({ userAccount, isOpen, onCloseModal, onUpdate }: ReadUserModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onCloseModal}
            size="medium"
            wrapperClassName="h-dvh items-center overflow-y-auto"
        >
            <AccountDetails
                accountData={userAccount}
                onUpdate={() => onUpdate('update', userAccount)}
            />
        </Modal>
    );
}
