import React from 'react';
// import { Grid, Divider, Button, Icon, List, Sticky } from 'semantic-ui-react'
import { translate } from 'react-switch-lang';
import AlertModal from '../../share/modal/alertModal';

class ModalCheckOutSuccessController extends React.Component {
    constructor(props) {
        super(props);
        const { model } = props;
        this.state = {
            model: model,
            open: true,
        };
    }

    onSubmit = () => {
        this.props.close();
        this.setState({
            open: false,
        });
    };

    render() {
        const { t, message = '' } = this.props;
        const { open, model } = this.state;
        return (
            <React.Fragment>
                <AlertModal
                    open={open}
                    size={'large'}
                    close={this.onClose}
                    content={
                        <React.Fragment>
                            <div className="module modalMessage">
                                <div className="messageParent">
                                    <div className="content">
                                        <p>{message}</p>
                                    </div>
                                </div>
                            </div>
                        </React.Fragment>
                    }
                    actions={[{ text: 'OK', className: 'btn submit', action: this.onSubmit }]}
                />
            </React.Fragment>
        );
    }
}

export default translate(ModalCheckOutSuccessController);
