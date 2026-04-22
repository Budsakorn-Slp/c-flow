import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { documentApproval, documentById, loadAssets } from '../../../../redux/actions/document'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById, getAssets } from '../../../../redux/selectors/document'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import OutOfSiteItemView from '../../share/formDocument/core/02_outOfSiteItemRequisitionDocuments'
import { loadAllCompanyBranch } from '../../../../redux/actions/masterData/companyBranchAPI'
import HeaderDocument from '../views/headerDocument'
import { checkEqualRequestState, checkArrayAlready } from '../../../../constant'
import { getAssetMasters } from '../../../../redux/selectors/masterData/assetType'
import { getCompanyBranchs } from '../../../../redux/selectors/masterData/companyBranch'
import TabActions from '../../share/components/tabActionsDocument'
import UploadSingleFile from '../../share/uploadSingleFile'
import ButtonActionDocument from '../views/buttonActionDocument'
import dayjs from 'dayjs'
class DocumentOutOfSiteItemController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            docId: '',
            titleCode: 'gnChangeWareHouse',
            file: {},
            dataReceive: {},
            isSetAssetData: true,
            isFirstLoad: true,
            isEditDocument: true
        }
    }
    componentDidMount() {
        let code = this.props.match.params.code
        let isCreate = this.props.match.params.id ? false : true
        let id = this.props.match.params.id ? this.props.match.params.id : null
        this.setState({ code: code, isCreate: isCreate, docId: id })
        this.props.loadUsers()
        this.props.loadAllCompanyBranch()
        this.props.documentApproval(code)
        this.props.loadAssets()
        if (!isCreate) {
            this.props.documentById(code, id)
        }
    }
    onChangeReqUser = (id) => {
        this.setState({ reqUserId: id })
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
    createDoc = (data) => {
        data.reqUserId = this.state.reqUserId
        this.props.callCreateDocument('gnChangeWarehouse', data)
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
    onClickSubmitDocument = () => {
        const { docId } = this.state
        this.props.onClickSubmitDocument(docId)
    }
    onClickCancelDocument = () => {
        const { docId } = this.state
        this.props.onClickCancelDocument(docId)
    }
    onClickApproveDocument = () => {
        const { docId } = this.state
        this.props.onClickApproveDocument(docId)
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
    setAssetCall = (data) => {
        this.setState({ userData: data })
    }
    onReceiveDataButton = (data) => {
        this.setState({ dataReceive: data })
    }
    onClickSubmit = () => {
        let data = this.state.dataReceive
        let updateAssets = []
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
        checkArrayAlready(data.listSelected) &&
            data.listSelected.map((val) => {
                let asset = {
                    assetId: val.assetId,
                    assetTypeId: val.assetTypeId,
                    assetNo: val.assetNo,
                    assetDescriptionTh: val.assetDescriptionTh,
                    assetDescriptionEn: val.assetDescriptionEn,
                    qty: parseInt(val.qty, 10),
                    detail: val.detail,
                    serialNumber: val.detail
                }
                updateAssets.push(asset)
                return val
            })
        let body = {
            receiveUser: {
                userId: data.receiveUserId,
                companyBranch: data.receiveCompany,
                teamId: data.receiveAgencyId,
                isOtherCompany: false,
                description: ''
            },
            tranferUser: {
                userId: data.tranferUserId,
                companyBranch: data.companyBranch,
                teamId: data.costCenterId
            },
            description: data.description,
            tranferDate: dayjs(data.tranferDate).toDate(),
            assets: updateAssets,
            isAllAcknowledge: data.isAllAcknowledge,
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
        const { t, allUser, documents, isCreate, isCallSuccessApi, documentByID, isThLanguage, companyBranchs, assets } = this.props
        const { titleCode, userData, dataReceive, dataAssetUpdate, isSetAssetData, isCallingAssetData, isFirstLoad,isEditDocument } = this.state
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
                                    <OutOfSiteItemView
                                        onClickBackPage={this.onClickBackPage}
                                        isCreate={isCreate}
                                        documentByID={documentByID}
                                        setAssetCall={this.setAssetCall}
                                        createDoc={this.createDoc}
                                        updateDoc={this.updateDoc}
                                        onClickSubmitDocument={this.onClickSubmitDocument}
                                        onClickCancelDocument={this.onClickCancelDocument}
                                        onClickApproveDocument={this.onClickApproveDocument}
                                        onSendComment={this.onSendComment}
                                        allUser={allUser}
                                        masterAssetType={dataAssetUpdate}
                                        document={documents.length > 0 ? documents[0] : []}
                                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                                        titleCode={titleCode}
                                        isThLanguage={isThLanguage}
                                        companyBranchs={companyBranchs}
                                        userData={userData}
                                        onUploadFile={this.onUploadFile}
                                        deleteFileDocument={this.deleteFileDocument}
                                        onReceiveDataButton={this.onReceiveDataButton}
                                        addViewer={this.addViewer}
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        onSearchAsset={this.onSearchAsset}
                                        isCallingAssetData={isCallingAssetData}
                                        onSuccessSetAsset={this.onSuccessSetAsset}
                                        canEditDocument={isEditDocument}
                                        dataReceive={dataReceive}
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
                            disabledOptions={[dataReceive.description, dataReceive.receiveUserId, dataReceive.receiveCompany]}
                            otherOptions={{ listSelected: dataReceive.listSelected }}
                            documentName="gnChangeWareHouse"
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
            masterAssetType: getAssetMasters(state),
            companyBranchs: getCompanyBranchs(state),
            assets: getAssets(state)
        }),
        (dispatch) => ({
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadAllCompanyBranch() {
                dispatch(loadAllCompanyBranch())
            },

            loadUsers() {
                dispatch(loadUsers())
            },
            loadAssets(assetCode, action) {
                dispatch(loadAssets(assetCode, action))
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            }
        })
    ),
    lifecycle({})
)(DocumentOutOfSiteItemController)
