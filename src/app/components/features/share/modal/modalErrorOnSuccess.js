import React, { createRef } from 'react';
// import { Grid, Divider, Button, Icon, List, Sticky } from 'semantic-ui-react'
import { translate } from 'react-switch-lang';
import AlertModal from '../modal/alertModal';

class ModalErrorOnSuccess extends React.Component {
    constructor(props) {
        super(props);
        const { data } = props;
        let errors = [];
        if (data && Array.isArray(data.errors)) {
            errors = data.errors;
        }
        this.state = {
            open: errors.length > 0,
        };
    }

    onClose = () => {
        this.setState({
            open: false,
        });
        this.props.onClose();
    };

    render() {
        const { open } = this.state;
        const { t, data } = this.props;
        let errors = [];
        if (data && Array.isArray(data.errors)) {
            errors = data.errors;
        }
        return (
            <React.Fragment>
                <AlertModal
                    // type="error"
                    open={open}
                    // size={"tiny"}
                    close={this.onClose}
                    // header={textHeaderModal}
                    content={
                        <div className="module modalErrorOnSuccess">
                            <div className="messageParent">
                                {errors.map((e, i) => {
                                    return (
                                        <div className="content" key={i}>
                                            <p>
                                                #{e.code} {e.message}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    }
                    actions={[{ text: 'OK', className: 'btn submit', action: this.onClose }]}
                />
            </React.Fragment>
        );
    }
}

export default translate(ModalErrorOnSuccess);
