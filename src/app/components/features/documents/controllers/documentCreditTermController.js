import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { documentApproval, documentById } from '../../../../redux/actions/document'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById } from '../../../../redux/selectors/document'
import {
    deliveryModeList,
    deliveryTermList,
    customerGroupList,
    paymentTermList,
    countryList,
    currencyList
} from '../../../../redux/selectors/documentMasterData'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers from '../../share/formDocument/finance/04_documentsRequestingRegistrationAndRequestingCreditTermsForCustomers'
import { checkArrayAlready, checkEqualRequestState } from '../../../../constant'
import HeaderDocument from '../views/headerDocument'
import UserOptionsDropdown from '../views/userOptionsDropdown'
import {
    getMasterCountry,
    getMasterCurrency,
    getMasterCustomerGroup,
    getMasterDeliveryMode,
    getMasterDeliveryTerm,
    getMasterPaymentTerm
} from '../../../../redux/actions/documentMasterData'
import TabActions from '../../share/components/tabActionsDocument'
import UploadSingleFile from '../../share/uploadSingleFile'
import ButtonActionDocument from '../views/buttonActionDocument'
import dayjs from 'dayjs'
class DocumentCreditTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            docId: '',
            modalMessage: false,
            message: '',
            isReject: true,
            headerDialog: '',
            titleCode: 'fnCustomerCreditTerm',
            reqUserId: '',
            file: {},
            dataReceive: {},
            isFirstLoad: true,
            isEditDocument: true,
            dataUpdate: {}
        }
    }
    componentDidMount() {
        let code = this.props.match.params.code
        let id = this.props.match.params.id ? this.props.match.params.id : null
        this.setState({ code: code, docId: id })
        this.props.loadUsers()
        this.props.documentApproval(code)
        this.props.getMasterCountry()
        this.props.getMasterCurrency()
        this.props.getMasterCustomerGroup()
        this.props.getMasterDeliveryMode()
        this.props.getMasterDeliveryTerm()
        this.props.getMasterPaymentTerm()
        if (!this.props.isCreate) {
            this.props.documentById(code, id)
        }
    }
    onReceiveDataButton = (data) => {
        this.setState({ dataReceive: data })
    }
    onChangeReqUser = (id) => {
        this.setState({ reqUserId: id })
    }
    createDoc = (data) => {
        data.reqUserId = this.state.reqUserId
        this.props.callCreateDocument('financeCustomerCreditTerm', data)
    }
    updateDoc = (data) => {
        const { docId } = this.state
        data.id = docId
        data.reqUserId = this.state.reqUserId
        this.props.callUpdateDocument(data)
    }
    onSuccessCall = (returnData) => {
        const { data, result } = returnData
        if (data && result) {
            this.props.history.replace('/documents')
        }
    }
    onSendComment = (messageInput) => {
        const { docId } = this.state
        let body = {
            message: messageInput
        }
        this.props.commentDocument(docId, body)
    }
    onSuccessComment = (returnData) => {
        const { code, docId } = this.state
        const { data, result } = returnData
        if (data && result) {
            this.props.documentById(code, docId)
            this.onClickCloseDialogMessage()
        }
    }
    onClickSubmitDocument = () => {
        const { docId } = this.state
        this.props.onClickSubmitDocument(docId, this.onSuccessComment)
    }
    onClickCancelDocument = () => {
        const { docId } = this.state
        this.props.onClickCancelDocument(docId, this.onSuccessComment)
    }
    onClickApproveDocument = () => {
        const { docId } = this.state
        this.props.onClickApproveDocument(docId, this.onSuccessComment)
    }
    onClickBackPage = () => {
        this.props.onClickBackPage()
    }
    onClickOpenDialogMessage = (type) => {
        this.props.onClickOpenDialogMessage(type, this.state.docId)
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
    onClickDelegateDocument = (id) => {
        const { docId } = this.state
        this.props.onClickDelegateDocument(docId, id)
    }
    onClickSubmit = () => {
        let data = { ...this.state.dataReceive }
        let approvalFlowData = []
        checkArrayAlready(data.setDataApprovalFlow) &&
            data.setDataApprovalFlow.map((val, i) => {
                let flow = {
                    userId: val.userId,
                    level: i + 1,
                    isRequireApprove: true
                }
                approvalFlowData.push(flow)
                return val
            })
        let body = {
            isNewCustomer: data.isNewCustomer,
            isPerson: data.isPerson,
            customerCode: data.customerCode,
            customerName: data.customerName,
            customerTax: data.customerTax,
            customerAddress: data.customerAddress,
            customerInvoiceCondition: data.customerInvoiceCondition,
            invoiceLocation: {
                locationName: data.invoiceLocationName,
                contactName: data.invoiceLocationContactName,
                contactNumber: data.invoiceLocationContactPhoneNumber
            },
            receiveCheckLocation: {
                locationName: data.receiveLocationName,
                contactName: data.receiveLocationContactName,
                contactNumber: data.receiveLocationContactPhoneNumber
            },
            receiveCheckCondition: data.receiveCheckCondition,
            invoiceCondition: data.invoiceCondition,
            customerGroupId: data.customerGroupId,
            currencyId: data.currencyId,
            countryId: data.countryId,
            paymentTermId: data.paymentTermId,
            deliveryTermId: data.deliveryTermId,
            deliveryModeId: data.deliveryModeId,
            isPayWithCash: data.isPayWithCash,
            reqObjective: data.reqObjective,
            isAllAcknowledge: data.isAllAcknowledge,
            reqDate: dayjs(data.reqDate).toDate(),
            approvalFlow: approvalFlowData,
            isMandatory: data.isMandatory,
            creditData: {
                creditLimit: !data.isPayWithCash ? data.dataCreditLine : 0,
                creditDate: !data.isPayWithCash ? data.dataCreditPeriod : 0,
                isMandatory: !data.isPayWithCash ? data.isMandatory : false
            }
        }
        if (this.props.isCreate) {
            this.createDoc(body)
        } else {
            this.updateDoc(body)
        }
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
        const {
            t,
            allUser,
            documents,
            documentByID,
            subDetailDocumentByType,
            transpotTypeOption,
            isCallSuccessApi,
            isCreate,
            isThLanguage,
            oilTypeOption
        } = this.props
        const { titleCode, dataReceive, isFirstLoad,isEditDocument } = this.state
        if (isCallSuccessApi) this.isCallSuccessApi()
        if (
            checkEqualRequestState(allUser) ||
            checkEqualRequestState(documents) ||
            checkEqualRequestState(transpotTypeOption) ||
            checkEqualRequestState(oilTypeOption) ||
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
                                    <UserOptionsDropdown
                                        documentByID={documentByID}
                                        isCreate={isCreate}
                                        allUser={allUser}
                                        onChangeReqUser={this.onChangeReqUser}
                                        canEditDocument={isEditDocument}
                                    />
                                    <DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers
                                        isCreate={isCreate}
                                        documentByID={documentByID}
                                        onClickBackPage={this.onClickBackPage}
                                        createDoc={this.createDoc}
                                        updateDoc={this.updateDoc}
                                        transpotTypeOption={transpotTypeOption}
                                        onClickSubmitDocument={this.onClickSubmitDocument}
                                        onClickCancelDocument={this.onClickCancelDocument}
                                        onClickApproveDocument={this.onClickApproveDocument}
                                        onSendComment={this.onSendComment}
                                        allUser={allUser}
                                        typeOptions={subDetailDocumentByType}
                                        oilTypeOption={oilTypeOption}
                                        document={documents.length > 0 ? documents[0] : []}
                                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                                        titleCode={titleCode}
                                        isThLanguage={isThLanguage}
                                        deliveryMode={this.props.deliveryMode}
                                        deliveryTerm={this.props.deliveryTerm}
                                        customerGroup={this.props.customerGroup}
                                        country={this.props.country}
                                        currency={this.props.currency}
                                        paymentTerm={this.props.paymentTerm}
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
                            disabledOptions={[
                                dataReceive.customerName,
                                dataReceive.reqDate,
                                dataReceive.customerTax,
                                dataReceive.reqObjective,
                                dataReceive.customerGroupId,
                                dataReceive.currencyId,
                                dataReceive.paymentTermId,
                                dataReceive.deliveryTermId,
                                dataReceive.deliveryModeId,
                                dataReceive.countryId,
                                dataReceive.customerAddress
                            ]}
                            // otherOptions={{ locations: locations }}
                            documentName="fnCustomerCreditTerm"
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
            deliveryMode: deliveryModeList(state),
            deliveryTerm: deliveryTermList(state),
            customerGroup: customerGroupList(state),
            country: countryList(state),
            currency: currencyList(state),
            paymentTerm: paymentTermList(state)
        }),
        (dispatch) => ({
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadUsers() {
                dispatch(loadUsers())
            },
            getMasterCountry() {
                dispatch(getMasterCountry())
            },
            getMasterCurrency() {
                dispatch(getMasterCurrency())
            },
            getMasterCustomerGroup() {
                dispatch(getMasterCustomerGroup())
            },
            getMasterDeliveryMode() {
                dispatch(getMasterDeliveryMode())
            },
            getMasterDeliveryTerm() {
                dispatch(getMasterDeliveryTerm())
            },
            getMasterPaymentTerm() {
                dispatch(getMasterPaymentTerm())
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            }
        })
    ),
    lifecycle({})
)(DocumentCreditTermController)
