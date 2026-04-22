import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import {
    documentApproval,
    createDocument,
    documentById,
    commentDocument,
    submitDocument,
    cancelDocument,
    updateDocument,
    approveDocument,
    questionDocument,
    rejectDocument,
    documentWithDoctypeFinance
} from '../../../../redux/actions/document'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById, getSubDetailDocumentByTypeFinance } from '../../../../redux/selectors/document'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import WithdrawMoney from '../../share/formDocument/finance/03_withdrawMoney'
import { checkEqualRequestState, setIndexDataItemArray } from '../../../../constant'
import InputMessageModal from '../../share/modal/inputMessageModal'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiCheck, mdiClose } from '@mdi/js'
import HeaderDocument from '../views/headerDocument'
import TabActions from '../../share/components/tabActionsDocument'
import UploadSingleFile from '../../share/uploadSingleFile'
import ButtonActionDocument from '../views/buttonActionDocument'
import { checkArrayAlready } from '../../../../constant'
class DocumentFinanceWithdrawMoneyController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            isCreate: true,
            docId: '',
            doctype: 'financeWithdraw',
            modalMessage: false,
            message: '',
            isReject: true,
            headerDialog: '',
            titleCode: 'fnWithdraw',
            file: {},
            dataReceive: {},
            isFirstLoad: true,
            isEditDocument: true,
            dataUpdate: {}
        }
    }
    componentDidMount() {
        let code = this.props.match.params.code
        let isCreate = this.props.match.params.id ? false : true
        let id = this.props.match.params.id ? this.props.match.params.id : null
        this.setState({ code: code, isCreate: isCreate, docId: id })
        this.props.loadUsers()
        this.props.documentApproval('fnWithdraw')
        // let getDocType = 'financeWithdrawType'
        this.props.documentWithDoctypeFinance()
        if (!isCreate) {
            this.props.documentById(code, id)
        }
    }
    createDoc = (data) => {
        this.props.createDocument(this.state.doctype, data, this.onSuccessCall)
    }
    updateDoc = (data) => {
        const { docId } = this.state
        data.id = docId
        // this.props.updateDocument(data, this.onSuccessComment)
        this.props.callUpdateDocument(data)
    }
    onSuccessCall = (returnData) => {
        const { data, result } = returnData
        if (data && result) {
            this.props.history.replace('/documents')
        }
    }
    onClickBackPage = () => {
        this.props.history.replace('/documents')
    }
    onSendComment = (messageInput) => {
        const { docId } = this.state
        let body = {
            message: messageInput
        }
        this.props.commentDocument(docId, body, this.onSuccessComment)
    }
    onSuccessComment = (returnData) => {
        const { docId } = this.state
        const { data, result } = returnData
        if (data && result) {
            this.props.documentById(this.state.doctype, docId)
            this.onClickCloseDialogMessage()
        }
    }
    onClickSubmitDocument = () => {
        const { docId } = this.state
        this.props.submitDocument(docId, this.onSuccessComment)
    }
    onClickCancelDocument = () => {
        const { docId } = this.state
        this.props.cancelDocument(docId, this.onSuccessComment)
    }
    onClickApproveDocument = () => {
        const { docId } = this.state
        this.props.approveDocument(docId, this.onSuccessComment)
    }
    onClickOpenDialogMessage = (type) => {
        const isReject = type === 'Reject'
        this.setState({ isReject: isReject, headerDialog: type })
        this.setState({ modalMessage: true })
    }
    onClickCloseDialogMessage = () => {
        this.setState({ modalMessage: false })
    }
    onClickQuestionDocument = () => {
        this.onClickActionDocument()
    }
    onClickRejectDocument = () => {
        this.onClickActionDocument()
    }
    onClickActionDocument = () => {
        const { isReject, docId, message } = this.state
        if (isReject) {
            this.props.rejectDocument(message, docId, this.onSuccessComment)
        } else {
            this.props.questionDocument(message, docId, this.onSuccessComment)
        }
    }
    onChangeMessage = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    onUploadFile = (file) => {
        const { documentByID } = this.props
        const documentId = !checkEqualRequestState(documentByID) ? documentByID.id : null
        const columnName = !checkEqualRequestState(documentByID) ? documentByID.documentCode : ''
        const body = {
            columnName: columnName,
            base64: file.base64
        }
        this.props.onUploadFile(documentId, body)
    }
    deleteFileDocument = (id) => {
        const { documentByID } = this.props
        const documentId = !checkEqualRequestState(documentByID) ? documentByID.id : null
        const fileId = id
        this.props.deleteFileDocument(documentId, fileId)
    }
    onSetFile = (data) => {
        this.setState({ file: data })
    }
    onUploadFile = () => {
        const { documentByID } = this.props
        const { file } = this.state
        const documentId = !checkEqualRequestState(documentByID) ? documentByID.id : null
        const columnName = !checkEqualRequestState(documentByID) ? documentByID.documentCode : ''
        const body = {
            columnName: columnName,
            base64: file.base64
        }
        this.props.onUploadFile(documentId, body)
    }
    deleteFileDocument = (id) => {
        const { documentByID } = this.props
        const documentId = !checkEqualRequestState(documentByID) ? documentByID.id : null
        const fileId = id
        this.props.deleteFileDocument(documentId, fileId)
    }
    onReceiveDataButton = (data) => {
        this.setState({ dataReceive: data })
    }
    onSuccessById = (returnData) => {
        this.props.onSuccessById()
    }
    onAddToComment = (id) => {
        this.props.onAddToComment(id)
    }
    addViewer = (userID) => {
        this.props.addViewer(this.state.docId, userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(this.state.docId, userID)
    }
    onClickSubmit = () => {
        const {
            isAllAcknowledge,
            reqUserId,
            agencyCode,
            dataAgency,
            reason,
            dataType,
            file,
            arrayInput,
            sum,
            approvalFlowUser,
            setDataApprovalFlow
        } = this.state.dataReceive
        let setArray = setIndexDataItemArray(arrayInput)
        setArray.map((e) => {
            e.description = e.dataDetail
            e.qty = parseInt(e.dataQuantity, 10)
            e.unitPrice = parseInt(e.dataUnit, 10)
            return e
        })
        let approvalFlowData = []
        checkArrayAlready(setDataApprovalFlow) &&
            setDataApprovalFlow.map((val, i) => {
                let flow = {
                    userId: val.userId,
                    level: i + 1,
                    isRequireApprove: true
                }
                approvalFlowData.push(flow)
                return val
            })
        let body = {
            reqUserId: reqUserId,
            agencyCode: agencyCode,
            dataAgency: dataAgency,
            reason: reason,
            withdrawTypeId: dataType,
            file: file,
            items: setArray,
            totalPrice: sum,
            isAllAcknowledge: isAllAcknowledge,
            approvalFlow: approvalFlowData
        }
        if (this.props.isCreate) {
            this.createDoc(body)
        } else {
            this.updateDoc(body)
        }
    }
    onClickDelegateDocument = (id) => {
        const { docId } = this.state
        this.props.onClickDelegateDocument(docId, id)
    }
    onClickNeedUpdate = () => {
        const { dataReceive } = this.state
        this.setState({ isEditDocument: !this.state.isEditDocument, dataUpdate: dataReceive })
    }
    isCallSuccessApi = () => {
        this.props.documentById(this.state.code, this.state.docId, this.onSuccessById())
        this.setState({ isEditDocument: true })
        this.onSuccessById()
    }
    render() {
        const { t, allUser, documents, documentByID, detailDocumentByTypeFinance, isCallSuccessApi } = this.props
        const { isCreate, message, modalMessage, headerDialog, titleCode, dataReceive, isFirstLoad,isEditDocument } = this.state
        if (isCallSuccessApi) this.isCallSuccessApi()
        if (
            checkEqualRequestState(allUser) ||
            checkEqualRequestState(detailDocumentByTypeFinance) ||
            checkEqualRequestState(documents) ||
            (!isCreate ? checkEqualRequestState(documentByID) : false)
        ) {
            return (
                <React.Fragment>
                    <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
                </React.Fragment>
            )
        } else {
            if (isFirstLoad) {
                setTimeout(() => {
                    this.setState({ isFirstLoad: false })
                }, 2000)
                return (
                    <React.Fragment>
                        <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
                    </React.Fragment>
                )
            } else {
                return (
                    <React.Fragment>
                        <HeaderDocument documentByID={documentByID} isCreate={isCreate} titleCode={titleCode} />
                        <TabActions
                            documentInfo={
                                <React.Fragment>
                                    <WithdrawMoney
                                        isCreate={isCreate}
                                        documentByID={documentByID}
                                        onClickBackPage={this.onClickBackPage}
                                        createDoc={this.createDoc}
                                        updateDoc={this.updateDoc}
                                        onClickSubmitDocument={this.onClickSubmitDocument}
                                        onClickCancelDocument={this.onClickCancelDocument}
                                        onClickApproveDocument={this.onClickApproveDocument}
                                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                                        onSendComment={this.onSendComment}
                                        allUser={allUser}
                                        typeOptions={detailDocumentByTypeFinance}
                                        document={documents.length > 0 ? documents[0] : []}
                                        titleCode={titleCode}
                                        onUploadFile={this.onUploadFile}
                                        deleteFileDocument={this.deleteFileDocument}
                                        onReceiveDataButton={this.onReceiveDataButton}
                                        addViewer={this.addViewer}
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        canEditDocument={isEditDocument}
                                    />
                                </React.Fragment>
                            }
                            attachFile={
                                <React.Fragment>
                                    <UploadSingleFile
                                        setData={this.onSetFile}
                                        onClickAddFile={this.onClickAddFile}
                                        dataTable={documentByID ? documentByID.files : []}
                                        delFile={this.delFile}
                                        onUploadFile={this.onUploadFile}
                                        deleteFileDocument={this.deleteFileDocument}
                                        canEditDocument={isEditDocument}
                                    />
                                </React.Fragment>
                            }
                            datas={documentByID ? documentByID : []}
                            isCreate={isCreate}
                            onSendComment={this.onSendComment}
                            onAddToComment={this.onAddToComment}
                        />
                        <ButtonActionDocument
                            documentByID={!isCreate && documentByID ? documentByID : {}}
                            isCreate={isCreate}
                            disabledOptions={[dataReceive.reqUserId, dataReceive.reason]}
                            otherOptions={{ datas: dataReceive.arrayInput }}
                            documentName="fnWithdraw"
                            onClickSubmit={this.onClickSubmit}
                            onClickSubmitDocument={this.onClickSubmitDocument}
                            onClickApproveDocument={this.onClickApproveDocument}
                            onClickCancelDocument={this.onClickCancelDocument}
                            onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                            onClickBackPage={this.onClickBackPage}
                            onClickDelegateDocument={this.onClickDelegateDocument}
                            allUser={allUser}
                            canEditDocument={isEditDocument}
                            onClickNeedUpdate={this.onClickNeedUpdate}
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
                    </React.Fragment>
                )
            }
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            allUser: getUsers(state),
            documents: getDocuments(state),
            documentByID: getDocumentById(state),
            isLoading: getLoading(state),
            detailDocumentByTypeFinance: getSubDetailDocumentByTypeFinance(state)
        }),
        (dispatch) => ({
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadUsers() {
                dispatch(loadUsers())
            },
            createDocument(code, body, action) {
                dispatch(createDocument(code, body, action))
            },
            updateDocument(body, action) {
                dispatch(updateDocument(body, action))
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            },
            commentDocument(id, body, action) {
                dispatch(commentDocument(id, body, action))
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
            documentWithDoctypeFinance() {
                dispatch(documentWithDoctypeFinance())
            },
            questionDocument(message, id, action) {
                dispatch(questionDocument(message, id, action))
            },
            rejectDocument(message, id, action) {
                dispatch(rejectDocument(message, id, action))
            }
        })
    ),
    lifecycle({})
)(DocumentFinanceWithdrawMoneyController)
