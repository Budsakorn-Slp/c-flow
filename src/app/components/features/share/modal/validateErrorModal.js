import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { Modal, List, Grid } from 'semantic-ui-react';
import { iconCloseModalError, iconLogoModalError } from '../../config';
import ActionModal from './actionModal';

class ErrorModal extends React.Component {
    constructor(props) {
        super(props);
        let openModal = false;
        const { errorList } = this.props;
        if (errorList && Array.isArray(errorList) && errorList.length > 0) {
            openModal = true;
        }
        this.state = {
            openModal: openModal,
            errorList: errorList,
        };
    }

    componentWillReceiveProps(props) {
        const { errorList } = props;
        let openModal = false;
        if (errorList && Array.isArray(errorList) && errorList.length > 0) {
            openModal = true;
        }
        this.setState({ errorList: errorList, openModal: openModal });
    }

    closeModal = () => this.setState({ openModal: false });

    render() {
        const { openModal, errorList } = this.state;
        return (
            <ActionModal
                {...{
                    typeAction: 'danger',
                    type: 'danger',
                    header: '',
                    detail: (
                        <Grid>
                            <Grid.Row>
                                <Grid.Column>
                                    <List divided verticalAlign="middle">
                                        {errorList.map((e, i) => {
                                            const { message, key } = e;
                                            const data = { message: message, path: key };
                                            return <ItemErrorObj key={i} {...data} />;
                                        })}
                                    </List>
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                    ),
                }}
                open={openModal}
                close={this.closeModal}
                cancelButtonName="OK"
            />
            // <React.Fragment>
            // 	<Modal open={openModal} size="tiny" className="module errorModal">
            // 		<Modal.Header>
            // 			<div className="boxHeaderContent">
            // 				<div className="boxImageClose" onClick={() => this.closeModal()}>
            // 					<img src={iconCloseModalError} alt="" />
            // 				</div>
            // 				<div className="boxImageLogo">
            // 					<img src={iconLogoModalError} alt="" />
            // 				</div>
            // 			</div>
            // 		</Modal.Header>
            // 		<Modal.Content scrolling>
            // 			<Modal.Description>

            // 			</Modal.Description>
            // 		</Modal.Content>
            // 	</Modal>
            // </React.Fragment>
        );
    }
}

const ItemErrorObj = ({ message, path }) => {
    return (
        <List.Item className="itemError">
            <List.Content>
                <p className="detailError header">{path}</p>
                <p className="detailError detail">{message}</p>
            </List.Content>
        </List.Item>
    );
};

export default compose(withRouter, connect(), lifecycle({}))(ErrorModal);
