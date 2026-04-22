import React from 'react';
import { Modal } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class AlertModal extends React.Component {
    // actions = [ { text:"", className:"", action:()=> {} } ]
    render() {
        const {
            open,
            size, //modal
            content, //text,content
            actions,
            close, //action
            t,
        } = this.props;

        let modalSize = 'large',
            modalActionButtons = [],
            modalContent = null;

        if (size) {
            modalSize = size;
        }

        if (Array.isArray(actions) && actions.length > 0) {
            modalActionButtons = actions.map((btn, i) => {
                let isDisabled = false;
                if (typeof btn.disabled === 'boolean') {
                    isDisabled = btn.disabled;
                }
                return (
                    <button key={i} className={`${btn.className}${isDisabled ? ' disabled' : ''}`} onClick={btn.action}>
                        {btn.text}
                    </button>
                );
            });
        }

        if (content) {
            modalContent = content;
        }

        return (
            <React.Fragment>
                <Modal
                    basic
                    open={open}
                    // onClose={close}
                    size={modalSize}
                    className="module alertModal"
                >
                    <Modal.Content scrolling>
                        <Modal.Description>
                            <div className="contentBox">{modalContent}</div>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>
                        <div className="actionBox">{modalActionButtons}</div>
                    </Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default translate(AlertModal);
