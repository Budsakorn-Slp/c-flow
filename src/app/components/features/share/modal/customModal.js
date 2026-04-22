import React from 'react';
import { Modal } from 'semantic-ui-react';

class CustomModal extends React.Component {
    render() {
        const { open, headerText, content, actions, close } = this.props;

        return (
            <React.Fragment>
                <Modal open={open} onClose={close}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content scrolling>
                        <Modal.Description>{content}</Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>{actions}</Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default CustomModal;
