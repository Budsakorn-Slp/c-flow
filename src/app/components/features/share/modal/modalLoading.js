import React from 'react';
import { Modal, Loader } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class ModalLoading extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <React.Fragment>
                <Modal basic open={true} className="module modalLoading">
                    <Modal.Content scrolling>
                        <Modal.Description>
                            <div className="contentBox">
                                <Loader active inline size="massive" />
                            </div>
                        </Modal.Description>
                    </Modal.Content>
                </Modal>
            </React.Fragment>
        );
    }
}

export default translate(ModalLoading);
