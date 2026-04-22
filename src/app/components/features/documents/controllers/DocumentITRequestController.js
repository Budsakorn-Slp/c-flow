/* eslint-disable no-sequences */
/* eslint-disable no-unused-expressions */
/* eslint-disable array-callback-return */
import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { Modal, Checkbox, Table, Input } from 'semantic-ui-react'
import { documentApproval, documentById, documentWithDoctype, loadAssetsIT, loadAssetType } from '../../../../redux/actions/document'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById, getSubDetailDocumentByType, getAssetsIT, getAssetType } from '../../../../redux/selectors/document'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiCheck, mdiClose, mdiMagnify } from '@mdi/js'
import ItDocument from '../../share/formDocument/it/00_ITDocumentRequest'
import { checkArrayAlready, checkEqualRequestState } from '../../../../constant'
import HeaderDocument from '../views/headerDocument'
import UserOptionsDropdown from '../views/userOptionsDropdown'
import TabActions from '../../share/components/tabActionsDocument'
import UploadSingleFile from '../../share/uploadSingleFile'
import ButtonActionDocument from '../views/buttonActionDocument'
class DocumentITRequestController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            isCreate: true,
            docId: '',
            doctype: 'itReqAsset',
            modalMessage: false,
            message: '',
            isReject: true,
            headerDialog: '',
            isOpenModalSelectItem: false,
            isDefault: true,
            allItem: [],
            assetTypeArray: [],
            itemsAdd: [],
            itemAddSelected: [],
            successItemAddSelected: [],
            idOfType: null,
            docIdReceive: '',
            titleCode: 'itReqAsset',
            assetTypeIds: [],
            file: {},
            dataReceive: {},
            isFirstLoad: true,
            isEditDocument: true,
            dataUpdate: {},
            assetItemSelect: [],
            searchText: '',
            assetSelected: [],
            onCallingSelectAsset: false,
            freezAssetItemSelect: []
        }
    }
    componentDidMount = () => {
        try {
            // let code = this.props.match.params.code
            let code = 'itReqAsset'
            let isCreate = this.props.match.params && this.props.match.params.id ? false : true
            let id = this.props.match.params.id ? this.props.match.params.id : null
            this.setState({ code: code, isCreate: isCreate, docId: id })
            this.props.loadUsers()
            this.props.loadAssetType()
            this.props.loadAssetsIT()
            this.props.documentApproval('itReqAsset')
            // let getDocType = 'financeWithdrawType';
            // this.props.documentWithDoctype(getDocType);
            if (!isCreate) {
                this.props.documentById(code, id)
            }
        } catch (error) {
            console.log('compoDi error', error)
        }
    }
    converData = (datas) => {
        if (checkArrayAlready(datas)) {
            let newData = []
            datas.forEach((val) => {
                let data = {
                    assetId: val.id ? val.id : val.assetId,
                    qty: val.reqQty ? val.reqQty : 0,
                    price: val.price ? val.price : 0
                }
                newData.push(data)
            })
            return newData
        } else {
            return []
        }
    }
    onClickSubmit = () => {
        const { assetType } = this.props
        const { isCreate, docId, dataReceive } = this.state
        let data = dataReceive
        let approvalFlowData = []
        if (checkArrayAlready(data.setDataApprovalFlow)) {
            data.setDataApprovalFlow.forEach((val, i) => {
                let flow = {
                    userId: val.userId,
                    level: i + 1,
                    isRequireApprove: true
                }
                approvalFlowData.push(flow)
            })
        }
        let dataHw = [...new Set(data.hwItemsList)]
        let dataSw = [...new Set(data.swItemsList)]
        let dataAd = [...new Set(data.adItemsList)]
        dataHw = this.converData(dataHw)
        dataSw = this.converData(dataSw)
        dataAd = this.converData(dataAd)
        let countPriceHW = this.calPriceItems(dataHw)
        let countPriceSW = this.calPriceItems(dataSw)
        let countPriceAD = this.calPriceItems(dataAd)
        let totalPrice = countPriceHW + countPriceSW + countPriceAD

        let body = {
            approvalFlow: approvalFlowData,
            isAllAcknowledge: data.isAllAcknowledge,
            reason: data.reason,
            isRequestHW: data.hwItemsList.length > 0,
            isRequestSW: data.swItemsList.length > 0,
            isRequestAD: data.adItemsList.length > 0,
            hwAssets: dataHw,
            swAssets: dataSw,
            adAssets: dataAd,
            totalPrice: parseInt(totalPrice, 10)
        }
        if (isCreate) {
            this.createDoc(body)
        } else {
            body.id = docId
            this.updateDoc(body)
        }
    }
    calPriceItems = (datas) => {
        let total = 0
        checkArrayAlready(datas) &&
            datas.forEach((val) => {
                total = val.price * val.qty + total
            })
        return parseInt(total, 10)
    }
    createDoc = (data) => {
        data.reqUserId = this.state.reqUserId
        this.props.callCreateDocument(this.state.code, data)
    }
    updateDoc = (data) => {
        data.reqUserId = this.state.reqUserId
        data.id = this.state.docId
        this.props.callUpdateDocument(data)
    }
    onSuccessCall = (returnData) => {
        const { data, result } = returnData
        if (data && result) {
            this.props.history.replace('/documents')
        }
    }
    onChangeReqUser = (id) => {
        this.setState({ reqUserId: id })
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
    modalSelectItem = () => {
        if (this.state.isOpenModalSelectItem) {
            this.onSubmitSelectItems()
        }
        this.setState({ isOpenModalSelectItem: !this.state.isOpenModalSelectItem })
    }
    setDefaulData = () => {
        const { assetsIT, assetType, documentByID } = this.props
        const { isCreate } = this.state
        let assetArray = assetType
        let empIdsAssets = []
        Array.isArray(assetArray) &&
            assetArray.length > 0 &&
            assetArray.map((e, i) => {
                e.active = false
                e.items = []
                empIdsAssets.push(e.id)
                if (!isCreate && documentByID && i === 0) e.items = documentByID && documentByID.document ? documentByID.document.hwAssets : ''
                if (!isCreate && documentByID && i === 1) e.items = documentByID && documentByID.document ? documentByID.document.swAssets : ''
                if (!isCreate && documentByID && i === 2) e.items = documentByID && documentByID.document ? documentByID.document.adAssets : ''
            })
        this.setState({
            assetTypeArray: assetArray,
            allItem: assetsIT,
            isDefault: false,
            assetTypeIds: empIdsAssets
        })
    }
    onSetDataSelected = (id) => {
        const { allItem, itemAddSelected } = this.state
        let empArray = allItem.filter((v) => v.assetTypeId === id)
        this.setState({
            itemsAdd: empArray,
            isOpenModalSelectItem: true,
            successItemAddSelected: [],
            idOfType: id,
            itemAddSelected: itemAddSelected ? itemAddSelected : []
        })
    }
    onChangeCheckbox = (i, id) => {
        const { itemAddSelected } = this.state
        let setChecked = itemAddSelected
        if (!setChecked.includes(id)) {
            setChecked[i] = id
        } else {
            setChecked[i] = false
        }
        this.setState({ itemAddSelected: setChecked })
    }
    onSubmitSelectItems = () => {
        this.setState({ onCallingSelectAsset: true })
        // const { itemAddSelected, assetTypeArray, idOfType, allItem } = this.state
        // const intersection = allItem.filter((element) => itemAddSelected.includes(element.id))
        // let newArray = assetTypeArray
        // intersection.map((data) => {
        //     data.assetId = data.id
        //     data.totalInStock > 0 ? (data.reqQty = 1) : (data.reqQty = 0)
        // })
        // newArray.forEach((val) => {
        //     if (val.id === idOfType && intersection.map((data) => data.assetTypeId === idOfType)) val.items = intersection
        // })
        // this.setState({ successItemAddSelected: itemAddSelected, isOpenModalSelectItem: false }, () => {
        //     this.setState({ itemAddSelected: [] })
        // })
    }
    onChangeValue = (name, value, index, assetTypeId) => {
        const { assetTypeArray } = this.state
        let array = assetTypeArray
        array.map((val) => {
            if (val.id === assetTypeId) {
                val.items[index][name] = value
            }
        })
        this.setState({ assetTypeArray: array })
    }
    deleteField = (index, assetTypeId) => {
        const { assetTypeArray } = this.state
        let array = assetTypeArray
        array.map((val) => {
            if (val.id === assetTypeId) {
                val.items.splice(index, 1)
            }
        })
        this.setState({ assetTypeArray: array })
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
        console.log('file', file)
        const documentId = !checkEqualRequestState(documentByID) ? documentByID.id : null
        const columnName = !checkEqualRequestState(documentByID) ? documentByID.documentCode : ''
        const body = {
            columnName: columnName,
            base64: file.base64,
            fileName: file.name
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
    componentDidUpdate(prevProps) {
        if (prevProps.documentByID.id !== this.props.documentByID.id) {
            this.setDefaulData()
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
    onClickCallAssetIT = (datas, code) => {
        this.setState({ assetItemSelect: datas }, () => {
            this.setState({ isOpenModalSelectItem: true })
        })
    }
    searchText = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.filterItems()
        })
    }
    filterItems = () => {
        const { assetItemSelect, freezAssetItemSelect, searchText } = this.state
        const filterItems = assetItemSelect.filter(
            (val) =>
                val.code.toLowerCase().includes(searchText.toLowerCase()) ||
                val.nameEn.toLowerCase().includes(searchText.toLowerCase()) ||
                val.nameTh.toLowerCase().includes(searchText.toLowerCase())
        )
        if (searchText === '' || searchText.length === 0) {
            this.setState({ assetItemSelect: freezAssetItemSelect })
        } else {
            this.setState({ assetItemSelect: filterItems })
        }
    }
    addItemAsset = (data) => {
        let assetSelected = this.state.assetSelected
        let assetItems = this.state.assetItemSelect
        assetSelected.push(data)
        const filterAsset = assetItems.filter((val) => !assetSelected.some((e) => e.id === val.id))
        this.setState({ assetItemSelect: filterAsset, freezAssetItemSelect: filterAsset, assetSelected: assetSelected })
    }
    onSuccessSetItem = () => {
        this.setState({ onCallingSelectAsset: false, isOpenModalSelectItem: false, searchText: '' })
    }
    render() {
        const { t, allUser, documents, documentByID, subDetailDocumentByType, assetsIT, assetType, allItem, isCallSuccessApi } = this.props
        const {
            isCreate,
            isOpenModalSelectItem,
            isDefault,
            assetTypeArray,
            itemsAdd,
            itemAddSelected,
            titleCode,
            dataReceive,
            isFirstLoad,
            isEditDocument,
            assetItemSelect,
            searchText,
            onCallingSelectAsset,
            assetSelected
        } = this.state
        if (isCallSuccessApi) this.isCallSuccessApi()
        if (
            checkEqualRequestState(allUser) ||
            checkEqualRequestState(assetsIT) ||
            checkEqualRequestState(assetType) ||
            checkEqualRequestState(allItem) ||
            checkEqualRequestState(documents) ||
            (!isCreate ? checkEqualRequestState(documentByID) : false)
        ) {
            return (
                <React.Fragment>
                    <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
                </React.Fragment>
            )
        } else {
            isDefault && this.setDefaulData()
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
                                    <ItDocument
                                        isCreate={isCreate}
                                        documentByID={documentByID}
                                        onClickBackPage={this.onClickBackPage}
                                        onSubmitData={this.onSubmitData}
                                        onClickSubmitDocument={this.onClickSubmitDocument}
                                        onClickCancelDocument={this.onClickCancelDocument}
                                        onClickApproveDocument={this.onClickApproveDocument}
                                        onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                                        onSendComment={this.onSendComment}
                                        allUser={allUser}
                                        typeOptions={subDetailDocumentByType}
                                        document={documents.length > 0 ? documents[0] : []}
                                        modalSelectItem={this.modalSelectItem}
                                        assetType={assetTypeArray}
                                        onSetDataSelected={this.onSetDataSelected}
                                        onChangeValue={this.onChangeValue}
                                        deleteField={this.deleteField}
                                        titleCode={titleCode}
                                        onUploadFile={this.onUploadFile}
                                        deleteFileDocument={this.deleteFileDocument}
                                        onReceiveDataButton={this.onReceiveDataButton}
                                        addViewer={this.addViewer}
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        canEditDocument={isEditDocument}
                                        allItemAsset={assetsIT}
                                        onClickCallAssetIT={this.onClickCallAssetIT}
                                        onSuccessSetItem={this.onSuccessSetItem}
                                        onCallingSelectAsset={onCallingSelectAsset}
                                        assetSelected={assetSelected}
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
                            disabledOptions={[dataReceive.reason]}
                            // otherOptions={{ locations: locations }}
                            documentName="itReqAsset"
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
                        <Modal open={isOpenModalSelectItem} onClose={this.modalSelectItem}>
                            <Modal.Header>
                                <div className="flex justify-between">
                                    <div>Select</div>

                                    <div className="flex justify-end p-2 items-center">
                                        <Input placeholder={t('common.search')} name="searchText" value={searchText} onChange={this.searchText} />
                                        {/* <Button className="btnBlue baseBtn" onClick={this.searchAsset}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiMagnify} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn"> {t('common.search')}</div>
                                        </Button> */}
                                    </div>
                                </div>
                            </Modal.Header>
                            <Modal.Content scrolling>
                                <div>
                                    <Table unstackable className=" !border  !border-solid !border-gray-200 test">
                                        <Table.Header>
                                            <Table.Row className="text-xl">
                                                <Table.HeaderCell width={4}>Code</Table.HeaderCell>
                                                <Table.HeaderCell>Name</Table.HeaderCell>
                                                <Table.HeaderCell width={4}>Description</Table.HeaderCell>
                                                <Table.HeaderCell textAlign="center" width={2}>
                                                    Cost
                                                </Table.HeaderCell>
                                                <Table.HeaderCell textAlign="right" width={2}>
                                                    Select
                                                </Table.HeaderCell>
                                            </Table.Row>
                                        </Table.Header>
                                        <Table.Body>
                                            {checkArrayAlready(assetItemSelect) ? (
                                                assetItemSelect.map((item, i) => {
                                                    return (
                                                        <Table.Row key={i} className="!cursor-pointer hover:!bg-gray-200 transition-all text-xl">
                                                            <Table.Cell className="truncate" width={4}>
                                                                {item.code}
                                                            </Table.Cell>
                                                            <Table.Cell className="truncate">{item.nameEn}</Table.Cell>
                                                            <Table.Cell className="truncate" width={4}>
                                                                {item.descriptionEn}
                                                            </Table.Cell>
                                                            <Table.Cell className="truncate" width={2} textAlign="center">
                                                                {item.price}
                                                            </Table.Cell>
                                                            <Table.Cell width={2} textAlign="right">
                                                                <buttom onClick={() => this.addItemAsset(item)} className="text-green-500">
                                                                    Select
                                                                </buttom>
                                                                {/* <Checkbox
                                                                    checked={checkArrayAlready(itemAddSelected) && itemAddSelected.includes(item.id)}
                                                                    onChange={(e) => this.onChangeCheckbox(i, item.id)}
                                                                    value={checkArrayAlready(itemAddSelected) && itemAddSelected.includes(item.id)}
                                                                /> */}
                                                            </Table.Cell>
                                                        </Table.Row>
                                                    )
                                                })
                                            ) : (
                                                <p className="text-center text-gray-400 py-6">No Data</p>
                                            )}
                                        </Table.Body>
                                    </Table>
                                </div>
                            </Modal.Content>
                            <Modal.Actions>
                                <div className="flex justify-center">
                                    <Button className="btnBlue baseBtn" onClick={this.onSubmitSelectItems}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiCheck} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn"> {t('common.submit')}</div>
                                    </Button>
                                    {/* <Button className="btnRed baseBtn" onClick={this.modalSelectItem}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiClose} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn"> {t('common.close')}</div>
                                    </Button> */}
                                </div>
                            </Modal.Actions>
                        </Modal>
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
            subDetailDocumentByType: getSubDetailDocumentByType(state),
            assetsIT: getAssetsIT(state),
            assetType: getAssetType(state)
        }),
        (dispatch) => ({
            loadAssetsIT(assetCode, action) {
                dispatch(loadAssetsIT(assetCode, action))
            },
            loadAssetType() {
                dispatch(loadAssetType())
            },
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadUsers() {
                dispatch(loadUsers())
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            },
            documentWithDoctype(type, action) {
                dispatch(documentWithDoctype(type, action))
            }
        })
    ),
    lifecycle({})
)(DocumentITRequestController)
