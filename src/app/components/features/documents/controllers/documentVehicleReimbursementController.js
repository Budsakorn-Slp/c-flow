import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { documentApproval, documentById, transportType, oilType } from '../../../../redux/actions/document'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById, getTranspotTypeOption, getOilTypeOption } from '../../../../redux/selectors/document'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import VehicleReimbursementDocuments from '../../share/formDocument/finance/01_vehicleReimbursementDocuments'
import { checkEqualRequestState, checkArrayAlready } from '../../../../constant'
import HeaderDocument from '../views/headerDocument'
import UserOptionsDropdown from '../views/userOptionsDropdown'
import TabActions from '../../share/components/tabActionsDocument'
import UploadSingleFile from '../../share/uploadSingleFile'
import ButtonActionDocument from '../views/buttonActionDocument'
import dayjs from 'dayjs'
import { REQUEST_STATE } from '../../../../redux/types'
class DocumentVehicleReimbursementController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            docId: '',
            modalMessage: false,
            message: '',
            isReject: true,
            headerDialog: '',
            titleCode: 'fnTransport',
            reqUserId: '',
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
        this.props.transportType()
        this.callOilDate(new Date())
        if (!this.props.isCreate) {
            this.props.documentById(code, id)
        }
    }
    callOilDate = (date) => {
        let updateDate = dayjs(date).format('YYYYMMDD')
        this.props.oilType(updateDate)
    }
    onChangeReqUser = (id) => {
        this.setState({ reqUserId: id })
    }
    createDoc = (data) => {
        data.reqUserId = this.state.reqUserId
        this.props.callCreateDocument('financeTransport', data)
    }
    updateDoc = (data) => {
        const { docId } = this.state
        data.id = docId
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
    onReceiveDataButton = (data) => {
        this.setState({ dataReceive: data })
    }
    onClickSubmit = () => {
        let data = this.state.dataReceive
        let approvalFlowData = []
        const { oilTypeOption } = this.props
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
        let oilData = {}
        checkArrayAlready(oilTypeOption) &&
            oilTypeOption.map((val) => {
                if (val.oilTypeId === data.oilTypeId) {
                    oilData = val
                }
            })
        let body = {
            transportTypeId: data.transportTypeId,
            transportDate: dayjs(data.transportDate).toDate(),
            transportObjective: data.transportObjective,
            projectId: null,
            isChargeProjectCost: data.isChargeProjectCost !== '01',
            locations: data.locations,
            oilType: oilData,
            // oilTypeId: data.oilTypeId,
            carLicense: data.carLicense,
            totalDistance: parseFloat(data.totalDistance),
            fuelPricePerLite: parseFloat(data.fuelPricePerLite),
            fuelConsumption: parseFloat(data.fuelConsumption),
            totalFuelPrice: parseFloat(data.totalFuelPrice),
            parkingFee: parseFloat(data.parkingFee),
            tollwayFee: parseFloat(data.tollwayFee),
            easyPassFee: parseFloat(data.easyPassFee),
            totalPrice: parseFloat(data.totalFuelPrice) + parseFloat(data.parkingFee) + parseFloat(data.easyPassFee) + parseFloat(data.tollwayFee),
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
        const { titleCode, dataReceive, isFirstLoad, isEditDocument } = this.state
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
                                    <VehicleReimbursementDocuments
                                        isCreate={isCreate}
                                        documentByID={documentByID}
                                        callOilDate={this.callOilDate}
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
                                        oilTypeOption={oilTypeOption !== REQUEST_STATE ? oilTypeOption : {}}
                                        document={documents.length > 0 ? documents[0] : []}
                                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                                        titleCode={titleCode}
                                        isThLanguage={isThLanguage}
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
                            disabledOptions={[dataReceive.transportObjective, dataReceive.transportDate]}
                            otherOptions={{ locations: dataReceive.locations }}
                            documentName="fnTransport"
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
            transpotTypeOption: getTranspotTypeOption(state),
            oilTypeOption: getOilTypeOption(state)
        }),
        (dispatch) => ({
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadUsers() {
                dispatch(loadUsers())
            },
            transportType() {
                dispatch(transportType())
            },
            oilType(date, action) {
                dispatch(oilType(date, action))
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            }
        })
    ),
    lifecycle({})
)(DocumentVehicleReimbursementController)
