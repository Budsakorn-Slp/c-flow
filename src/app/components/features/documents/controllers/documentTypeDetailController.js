import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate, getLanguage } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import 'react-toastify/dist/ReactToastify.css'
import {
    updateDocument,
    submitDocument,
    cancelDocument,
    approveDocument,
    questionDocument,
    rejectDocument,
    commentDocument,
    uploadFilesDocument,
    deleteFileDocument,
    onAddToComment,
    addViewerDocument,
    deleteViewerDocument,
    delegateDocument
} from '../../../../redux/actions/document'
import ComingSoonPage from '../../share/comingSoonPage'
import DocumentMemoController from './documentMemoController'
import DocumentApproveToLeaveCompany from './documentApproveToLeaveCompany'
import DocumentFinanceWithdrawMoneyController from './documentFinanceWithdrawMoneyController'
import DocumentITRequestController from './documentITRequestController'
import DocumentSellerRegisterController from './documentSellerRegisterController'
import InputMessageModal from '../../share/modal/inputMessageModal'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import DocumentCustomerEntertainController from './documentCustomerEntertainController'
import { mdiCheck, mdiClose } from '@mdi/js'
import DocumentVehicleReimbursementController from './documentVehicleReimbursementController'
import DocumentCreditTermController from './documentCreditTermController'
import DocumentTranferController from './documentTranferController'
import DocumentCutPropertiesController from './documentCutPropertiesController'
import DocumentRequestPropertiesController from './documentRequirePropertiesController'
import DocumentOutOfSiteItemController from './documentOutOfSiteItemController'
import DocumentPurchaseRequest from './documentPurchaseRequest'
// import ButtonBackToTop from '../views/buttonBackToTop'
class DocumentTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            headerDialog: '',
            message: '',
            modalMessage: false,
            setIdDocument: '',
            isReject: false,
            isCallSuccessApi: false,
            isCreate: false
        }
    }
    ///////////////////////////////////////////////      Call Did Mount      ////////////////////////////////////////////
    componentDidMount() {
        let code = this.props.match.params.code
        let id = this.props.match.params.id ? this.props.match.params.id : null
        this.setState({ code: code, docId: id })
    }
    ///////////////////////////////////////////////      Functions      ////////////////////////////////////////////
    backHomePage = () => {
        this.props.history.replace('/home')
    }
    onClickBackPage = () => {
        this.props.history.replace('/documents')
    }
    callUpdateDocument = (body) => {
        this.props.updateDocument(body, this.onSuccessCall)
    }
    onClickSubmitDocument = (id) => {
        this.props.submitDocument(id, this.onSuccessCall)
    }
    onClickCancelDocument = (id) => {
        this.props.cancelDocument(id, this.onSuccessCall)
    }
    onClickApproveDocument = (id) => {
        this.props.approveDocument(id, this.onSuccessCall)
    }
    onClickQuestionDocument = (id) => {
        this.onClickActionDocument()
    }
    onClickRejectDocument = (id) => {
        this.onClickActionDocument()
    }
    onClickActionDocument = () => {
        const { docId, message, isReject } = this.state
        if (isReject) {
            this.props.rejectDocument(message, docId, this.onSuccessCall)
        } else {
            this.props.questionDocument(message, docId, this.onSuccessCall)
        }
    }

    onClickCloseDialogMessage = () => {
        this.setState({ modalMessage: false })
    }
    onClickOpenDialogMessage = (type, id) => {
        this.setState({ modalMessage: true, headerDialog: type, isReject: type === 'Reject', setIdDocument: id, message: '' })
    }
    onChangeMessage = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    commentDocument = (id, body) => {
        this.props.commentDocument(id, body, this.onSuccessCall)
    }
    onAddToComment = (id, body) => {
        this.props.onAddToComment(this.state.docId, id, this.onSuccessCall)
    }
    onSuccessCall = (returnData) => {
        const { data, result } = returnData
        if (data && result) {
            this.setState({ isCallSuccessApi: true, modalMessage: false })
        }
    }
    onSuccessById = () => {
        this.setState({ isCallSuccessApi: false })
    }
    onUploadFile = (id, body) => {
        this.props.uploadFilesDocument(id, body, this.onSuccessCall)
    }
    deleteFileDocument = (docId, fileId) => {
        this.props.deleteFileDocument(docId, fileId, this.onSuccessCall)
    }
    addViewer = (docId, userId) => {
        this.props.addViewerDocument(docId, userId, this.onSuccessCall)
    }
    onClickDeleteViewer = (docId, userId) => {
        this.props.deleteViewerDocument(docId, userId, this.onSuccessCall)
    }
    onClickDelegateDocument = (docId, userId) => {
        this.props.delegateDocument(docId, userId, this.onSuccessCall)
    }

    ///////////////////////////////////////////////      Render Display      ////////////////////////////////////////////
    checkCodeRender = (code) => {
        const { isCallSuccessApi, isCreate } = this.state
        const isThLanguage = getLanguage() === 'th'
        if (code === 'gnMemo') {
            return (
                <DocumentMemoController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onAddToComment={this.onAddToComment}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'hrLeaveOutsite') {
            return (
                <DocumentApproveToLeaveCompany
                    onUploadFile={this.onUploadFile}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                    callUpdateDocument={this.callUpdateDocument}
                />
            )
        }
        if (code === 'fnWithdraw') {
            return (
                <DocumentFinanceWithdrawMoneyController
                    onUploadFile={this.onUploadFile}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                    callUpdateDocument={this.callUpdateDocument}
                />
            )
        }
        if (code === 'pcRegister') {
            return (
                <DocumentSellerRegisterController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'fnCustomerEntertain') {
            return (
                <DocumentCustomerEntertainController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'fnTransport') {
            return (
                <DocumentVehicleReimbursementController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'fnCustomerCreditTerm') {
            return (
                <DocumentCreditTermController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'amTranfer') {
            return (
                <DocumentTranferController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'amCutoffAsset') {
            return (
                <DocumentCutPropertiesController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'amRequestAsset') {
            return (
                <DocumentRequestPropertiesController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'gnChangeWareHouse') {
            return (
                <DocumentOutOfSiteItemController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'itReqAsset') {
            return (
                <DocumentITRequestController
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        }
        if (code === 'pcRequest') {
            return (
                <DocumentPurchaseRequest
                    onClickBackPage={this.onClickBackPage}
                    callUpdateDocument={this.callUpdateDocument}
                    onClickSubmitDocument={this.onClickSubmitDocument}
                    onClickCancelDocument={this.onClickCancelDocument}
                    onClickApproveDocument={this.onClickApproveDocument}
                    onClickQuestionDocument={this.onClickQuestionDocument}
                    onClickRejectDocument={this.onClickRejectDocument}
                    onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                    commentDocument={this.commentDocument}
                    onSuccessById={this.onSuccessById}
                    isCallSuccessApi={isCallSuccessApi}
                    isCreate={isCreate}
                    isThLanguage={isThLanguage}
                    onUploadFile={this.onUploadFile}
                    deleteFileDocument={this.deleteFileDocument}
                    onAddToComment={this.onAddToComment}
                    addViewer={this.addViewer}
                    onClickDeleteViewer={this.onClickDeleteViewer}
                    onClickDelegateDocument={this.onClickDelegateDocument}
                />
            )
        } else {
            return <ComingSoonPage backHomePage={this.backHomePage} />
        }
    }
    ///////////////////////////////////////////////      Call Render      ////////////////////////////////////////////
    render() {
        const { code, headerDialog, modalMessage, message } = this.state
        const { t } = this.props
        return (
            <React.Fragment id="top">
                <div>{this.checkCodeRender(code)}</div>
                {/* <ButtonBackToTop /> */}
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
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({
            updateDocument(body, action) {
                dispatch(updateDocument(body, action))
            },
            submitDocument(id, action) {
                dispatch(submitDocument(id, action))
            },
            cancelDocument(id, action) {
                dispatch(cancelDocument(id, action))
            },
            approveDocument(id, action) {
                dispatch(approveDocument(id, action))
            },
            questionDocument(message, id, action) {
                dispatch(questionDocument(message, id, action))
            },
            rejectDocument(message, id, action) {
                dispatch(rejectDocument(message, id, action))
            },
            commentDocument(id, body, action) {
                dispatch(commentDocument(id, body, action))
            },
            onAddToComment(docid, id, action) {
                dispatch(onAddToComment(docid, id, action))
            },
            uploadFilesDocument(id, body, action) {
                dispatch(uploadFilesDocument(id, body, action))
            },
            deleteFileDocument(docId, fileId, action) {
                dispatch(deleteFileDocument(docId, fileId, action))
            },
            addViewerDocument(docId, userId, action) {
                dispatch(addViewerDocument(docId, userId, action))
            },
            deleteViewerDocument(docId, userId, action) {
                dispatch(deleteViewerDocument(docId, userId, action))
            },
            delegateDocument(docId, userId, action) {
                dispatch(delegateDocument(docId, userId, action))
            }
        })
    ),
    lifecycle({})
)(DocumentTypeController)
