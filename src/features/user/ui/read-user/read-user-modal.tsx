import Modal from '@/components/ui/modal';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { AccountDetails } from '@/features/user/ui/read-user/account-details';

interface ReadUserModalProps {
    userAccount: UserAccountDetails;
    isOpen: boolean;
    onCloseModal: () => void;
}

export function ReadUserModal({ userAccount, isOpen, onCloseModal }: ReadUserModalProps) {
    return (
        <Modal
            open={isOpen}
            onClose={onCloseModal}
            size="medium"
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            <AccountDetails accountData={userAccount} />
        </Modal>
    );
}
