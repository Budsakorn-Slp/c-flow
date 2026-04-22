import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { documentApproval, documentById, projectList, loadAssets } from '../../../../redux/actions/document'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById, getProjectOption, getAssets } from '../../../../redux/selectors/document'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import { checkEqualRequestState, checkArrayAlready } from '../../../../constant'
import HeaderDocument from '../views/headerDocument'
import BudgetCheckPurchaseReQuest from '../../share/formDocument/purchase/02_budgetCheckPurchaseReQuest'
import UserOptionsDropdown from '../views/userOptionsDropdown'
import TabActions from '../../share/components/tabActionsDocument'
import UploadSingleFile from '../../share/uploadSingleFile'
import ButtonActionDocument from '../views/buttonActionDocument'
import { getVenders } from '../../../../redux/selectors/masterData/vender'
import { loadAllVender } from '../../../../redux/actions/masterData/verdorAPI'
import { loadTeam } from '../../../../redux/actions/users'
import { getTeams } from '../../../../redux/selectors/users'
import { loadAllCompanyBranch } from '../../../../redux/actions/masterData/companyBranchAPI'
import { getCompanyBranchs } from '../../../../redux/selectors/masterData/companyBranch'
import { getMasterCurrency } from '../../../../redux/actions/documentMasterData'
import { currencyList } from '../../../../redux/selectors/documentMasterData'

class DocumentPcRequestCrateController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            docId: '',
            modalMessage: false,
            titleCode: 'pcRequest',
            file: {},
            dataReceive: {},
            isFirstLoad: true,
            isSetAssetData: true,
            isCallingAssetData: false,
            dataAssetUpdate: [],
            isEditDocument: true
        }
    }
    componentDidMount() {
        // let code = this.props.match.params.code
        let code = 'pcRequest'
        let isCreate = this.props.match.params.id ? false : true
        let id = this.props.match.params.id ? this.props.match.params.id : null
        this.setState({ code: code, isCreate: isCreate, docId: id })
        this.props.loadUsers()
        this.props.loadAllVender()
        this.props.loadTeam()
        this.props.loadAllCompanyBranch()
        this.props.getMasterCurrency()
        this.props.loadAssets()
        this.props.projectList()
        this.props.documentApproval(code)
        if (!isCreate) {
            this.props.documentById(code, id)
        }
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
    onClickBackPage = () => {
        this.props.history.replace('/documents')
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
    onChangeReqUser = (id) => {
        this.setState({ reqUserId: id })
    }
    createDoc = (data) => {
        data.reqUserId = this.state.reqUserId
        this.props.callCreateDocument('purchaseRequest', data)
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
    onReceiveDataButton = (data) => {
        this.setState({ dataReceive: data })
    }
    onClickSubmit = () => {
        console.log('this.state.dataReceive', this.state.dataReceive)
        const {
            requestNo,
            teamId,
            setDataApprovalFlow,
            listSelected,
            venderId,
            reqName,
            reqDate,
            projectId,
            companyBranchId,
            currencyId,
            description,
            total,
            totalBeforeDiscount,
            discountPercent,
            discountNumber
        } = this.state.dataReceive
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
            reqUserId: requestNo,
            approvalFlow: approvalFlowData,

            venderId: venderId,
            reqDate: reqDate,
            reqName: reqName,
            projectId: projectId,
            teamId: teamId,
            companyBranchId: companyBranchId,
            currencyId: currencyId,
            description: description,
            items: listSelected,
            discountPercent: discountPercent,
            discountNumber: discountNumber,
            totalBeforeDiscount: totalBeforeDiscount,
            total: total
        }
        // console.log('body', body)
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
    onSearchAsset = (searchText) => {
        this.setState({ isSetAssetData: true, isCallingAssetData: true })
        this.props.loadAssets(searchText, this.onSuccessSearchAsset)
    }
    onSuccessSearchAsset = (callBack) => {
        const { datas, result } = callBack
        if (datas && result) {
            this.setState({ dataAssetUpdate: datas }, () => {
                this.setState({ isSetAssetData: false })
            })
        } else {
            this.setState({ dataAssetUpdate: [] })
        }
    }
    setAssetData = () => {
        const { assets } = this.props
        this.setState({ dataAssetUpdate: assets }, () => {
            this.setState({ isSetAssetData: false, isCallingAssetData: true })
        })
    }
    onSuccessSetAsset = () => {
        this.setState({ isCallingAssetData: false })
    }
    onClickNeedUpdate = () => {
        const { dataReceive } = this.state
        this.setState({ isEditDocument: !this.state.isEditDocument, dataUpdate: dataReceive })
    }
    isCallSuccessApi = () => {
        this.props.documentById(this.state.code, this.state.docId, this.onSuccessById)
        this.setState({ isEditDocument: true })
        this.onSuccessById()
    }
    render() {
        const {
            t,
            allUser,
            documents,
            documentByID,
            isCreate,
            isCallSuccessApi,
            projectOption,
            venders,
            allTeams,
            companyBranchs,
            currency,
            assets
        } = this.props
        const { modalMessage, titleCode, dataReceive, isFirstLoad, isSetAssetData, dataAssetUpdate, isCallingAssetData, isEditDocument } = this.state
        if (isCallSuccessApi) this.isCallSuccessApi()
        if (!checkEqualRequestState(assets) && isSetAssetData) this.setAssetData()
        if (checkEqualRequestState(allUser) || checkEqualRequestState(documents) || (!isCreate ? checkEqualRequestState(documentByID) : false)) {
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
                                    {/* <UserOptionsDropdown
                                        documentByID={documentByID}
                                        isCreate={isCreate}
                                        allUser={allUser}
                                        onChangeReqUser={this.onChangeReqUser}
                                    /> */}
                                    <BudgetCheckPurchaseReQuest
                                        documentByID={documentByID}
                                        onClickBackPage={this.onClickBackPage}
                                        onClickSubmitDocument={this.onClickSubmitDocument}
                                        onClickCancelDocument={this.onClickCancelDocument}
                                        onClickApproveDocument={this.onClickApproveDocument}
                                        createDoc={this.createDoc}
                                        updateDoc={this.updateDoc}
                                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                                        onClickCloseDialogMessage={this.onClickCloseDialogMessage}
                                        onClickQuestionDocument={this.onClickQuestionDocument}
                                        onClickRejectDocument={this.onClickRejectDocument}
                                        allTeams={!checkEqualRequestState(allTeams) ? allTeams : []}
                                        venders={!checkEqualRequestState(venders) ? venders : []}
                                        companyBranchs={!checkEqualRequestState(companyBranchs) ? companyBranchs : []}
                                        currency={!checkEqualRequestState(currency) ? currency : []}
                                        masterAssetType={dataAssetUpdate}
                                        projectOption={!checkEqualRequestState(projectOption) ? projectOption : []}
                                        allUser={allUser}
                                        modalMessage={modalMessage}
                                        document={documents.length > 0 ? documents[0] : []}
                                        isCreate={isCreate}
                                        onUploadFile={this.onUploadFile}
                                        deleteFileDocument={this.deleteFileDocument}
                                        onReceiveDataButton={this.onReceiveDataButton}
                                        addViewer={this.addViewer}
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        onSearchAsset={this.onSearchAsset}
                                        isCallingAssetData={isCallingAssetData}
                                        onSuccessSetAsset={this.onSuccessSetAsset}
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
                                dataReceive.venderId,
                                dataReceive.reqDate,
                                dataReceive.reqName,
                                dataReceive.teamId,
                                dataReceive.companyBranchId,
                                dataReceive.currencyId,
                                dataReceive.items
                            ]}
                            documentName="pcRequest"
                            onClickSubmit={this.onClickSubmit}
                            onClickSubmitDocument={this.onClickSubmitDocument}
                            onClickApproveDocument={this.onClickApproveDocument}
                            onClickCancelDocument={this.onClickCancelDocument}
                            onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                            onClickBackPage={this.onClickBackPage}
                            onClickDelegateDocument={this.onClickDelegateDocument}
                            allUser={allUser}
                            onClickNeedUpdate={this.onClickNeedUpdate}
                            canEditDocument={isEditDocument}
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
            projectOption: getProjectOption(state),
            venders: getVenders(state),
            allTeams: getTeams(state),
            companyBranchs: getCompanyBranchs(state),
            currency: currencyList(state),
            assets: getAssets(state)
        }),
        (dispatch) => ({
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadUsers() {
                dispatch(loadUsers())
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            },
            loadAllVender() {
                dispatch(loadAllVender())
            },
            loadTeam() {
                dispatch(loadTeam())
            },
            loadAllCompanyBranch() {
                dispatch(loadAllCompanyBranch())
            },
            getMasterCurrency() {
                dispatch(getMasterCurrency())
            },
            loadAssets(assetCode, action) {
                dispatch(loadAssets(assetCode, action))
            },
            projectList() {
                dispatch(projectList())
            }
        })
    ),
    lifecycle({})
)(DocumentPcRequestCrateController)
