import React, { Component, Fragment } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import { translate } from 'react-switch-lang';
import MemoView from '../../share/formDocument/core/01_memo';
import InputMessageModal from '../../share/modal/inputMessageModal';
import Button from '@material-ui/core/Button';
import Icon from '@mdi/react';
import { mdiCheck, mdiClose } from '@mdi/js';
class DocumentMemoView extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalMessage: false,
            message: '',
            isReject: true,
            headerDialog: '',
            titleCode: 'memo'
        };
    }
    createDoc = (data) => {
        this.props.createDoc(data);
    };
    updateDoc = (data) => {
        this.props.updateDoc(data);
    };
    onClickBackPage = () => {
        this.props.onClickBackPage();
    };
    onSendComment = (messageInput) => {
        this.props.onSendComment(messageInput);
    };
    onClickSubmitDocument = () => {
        this.props.onClickSubmitDocument();
    };
    onClickCancelDocument = () => {
        this.props.onClickCancelDocument();
    };
    onClickApproveDocument = () => {
        this.props.onClickApproveDocument();
    };
    onClickOpenDialogMessage = (type) => {
        const isReject = type === 'Reject';
        this.setState({ isReject: isReject, headerDialog: type });
        this.props.onClickOpenDialogMessage();
    };
    onClickCloseDialogMessage = () => {
        this.props.onClickCloseDialogMessage();
    };
    onClickActionDocument = () => {
        const { isReject } = this.state;
        if (isReject) {
            this.props.onClickRejectDocument(this.state.message);
        } else {
            this.props.onClickQuestionDocument(this.state.message);
        }
    };
    onChangeMessage = (e, { name, value }) => {
        this.setState({ [name]: value });
    };
    render() {
        const { t, allUser, document, documentByID, isCreate, modalMessage } = this.props;
        const { message, headerDialog ,titleCode} = this.state;
        return (
            <Fragment>
                <div className="w-full ">
                    <MemoView
                        documentByID={documentByID}
                        onClickBackPage={this.onClickBackPage}
                        createDoc={this.createDoc}
                        updateDoc={this.updateDoc}
                        onSendComment={this.onSendComment}
                        onClickSubmitDocument={this.onClickSubmitDocument}
                        onClickCancelDocument={this.onClickCancelDocument}
                        onClickApproveDocument={this.onClickApproveDocument}
                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                        allUser={allUser}
                        document={document}
                        isCreate={isCreate}
                        titleCode={titleCode}
                    />
                    <InputMessageModal
                        message={message}
                        onChangeMessage={this.onChangeMessage}
                        open={modalMessage}
                        headerText={headerDialog}
                        actions={
                            <div className="flex justify-center">
                                <Button className="btnBlue baseBtn" onClick={this.onClickActionDocument}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiCheck} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn"> {t('common.submit')}</div>
                                    
                                </Button>
                                <Button className="btnRed baseBtn" onClick={this.onClickCloseDialogMessage}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiClose} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn"> {t('common.close')}</div>
                                    
                                </Button>
                            </div>
                        }
                    />
                </div>
            </Fragment>
        );
    }
}
DocumentMemoView.default = {
    message: ''
};
export default translate(DocumentMemoView);
