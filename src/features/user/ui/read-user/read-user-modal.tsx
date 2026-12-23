import { CRUDModalType } from '@/types/crud-modal';

import Modal from '@/components/ui/modal';

import { UserDetails } from '@/features/user/domain/user-read-models';
import { UserDetailsView } from '@/features/user/ui/read-user/user-details-view';

interface ReadUserModalProps {
    user: UserDetails;
    onClose: () => void;
    onRequestEdit: (type: CRUDModalType, user: UserDetails) => void;
}

export function ReadUserModal({ user, onClose, onRequestEdit }: ReadUserModalProps) {
    return (
        <Modal
            isOpen
            onClose={onClose}
            size="medium"
            ariaLabelledBy="read-user-details-heading"
            wrapperClassName="h-dvh items-center overflow-y-auto"
        >
            <UserDetailsView user={user} onRequestEdit={() => onRequestEdit('update', user)} />
        </Modal>
    );
}
