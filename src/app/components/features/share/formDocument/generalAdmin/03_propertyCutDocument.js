import React from 'react'

import { Form, TextArea, Input } from 'semantic-ui-react'
import { t } from 'react-switch-lang'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import { checkArrayAlready, checkEqualRequestState } from '../../../../../constant'
import { mdiTrashCanOutline } from '@mdi/js'
import AssetSelectModal from '../../../documents/views/assetSelectModal'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiPlus } from '@mdi/js'
import dayjs from 'dayjs'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
class propertyCutDocumentView extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            description: '',
            isAllAcknowledge: false,
            assetSelected: [],
            freezDefault: [],
            assetList: [],
            canEdit: true,
            isDafaultData: true,
            isModalActive: false,
            dataFile: [],
            file: {}
        }
    }
    onChange = (e, { name, value, checked }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeEditor = (value) => {
        this.setState({ description: value }, () => {
            this.onReceiveDataButton()
        })
    }
    selectedAsset = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onClickCallAddAsset = (data) => {
        this.setState({ isModalActive: true })
    }
    onClickAddAsset = (data) => {
        let assetSelected = this.state.assetSelected
        let listSelected = this.state.listSelected
        if (data && !assetSelected.includes(data.id)) {
            assetSelected.push(data.id)
            listSelected.push(data)
        }
        this.setState({ assetSelected: assetSelected, listSelected: listSelected }, () => {
            this.onReceiveDataButton()
            this.checkListData(this.state.freezDefault)
        })
    }
    checkListData = (assets) => {
        const updateArray = assets.filter((ele) => !this.state.assetSelected.find((val) => val === ele.id))
        this.setState({ assetList: updateArray, freezDefault: assets }, () => {
            this.onReceiveDataButton()
        })
    }
    onCloseModal = () => {
        this.setState({ isModalActive: false })
    }
    onClickAdd = () => {
        const receiveArray = this.state.assetList.filter((ele) => this.state.assetSelected.includes(ele.id))
        this.setState({ listSelected: receiveArray, assetSelected: [] }, () => {
            this.onReceiveDataButton()
        })
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeQty = (e, i, totalInStock) => {
        let { name, value } = e.target
        if (name === 'reqQty') value = parseInt(value, 10)
        const { listSelected } = this.state
        const updatedListSelected = [...listSelected]
        updatedListSelected[i][name] = Math.min(value, totalInStock)
        this.setState({ listSelected: updatedListSelected }, () => {
            this.onReceiveDataButton()
        })
    }
    onDeleteAsset = (i) => {
        const { listSelected, assetSelected } = this.state
        const updatedListSelected = [...listSelected]
        updatedListSelected.splice(i, 1)
        assetSelected.splice(i, 1)
        this.setState({ listSelected: updatedListSelected, assetSelected: assetSelected }, () => {
            this.onReceiveDataButton()
            this.checkListData(this.state.freezDefault)
        })
    }
    onChangeValueInItems = (e, i, totalInStock) => {
        let { name, value } = e.target
        const updatedListSelected = [...this.state.listSelected]
        if (name === 'reqQty') {
            value = parseInt(value, 10)
            updatedListSelected[i].reqQty = Math.min(value, totalInStock)
        } else {
            updatedListSelected[i][name] = value
        }
        this.setState({ listSelected: updatedListSelected }, () => {
            this.onReceiveDataButton()
        })
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    setDefaultData = () => {
        let _props = this.props
        let masterAssetArray = checkArrayAlready(_props.masterAssetType)
            ? _props.masterAssetType.map((val) => ({
                  ...val,
                  key: val.id,
                  text: val.nameTh,
                  value: val.id,
                  assetId: val.id,
                  currentPrice: 0,
                  price: val.price,
                  orderDate: '',
                  assetCode: val.code,
                  assetDescription:
                      val.descriptionTh && val.descriptionTh.length > 0 ? val.descriptionTh : val.descriptionEn ? val.descriptionEn : '',
                  reqQty: 1
              }))
            : []
        let setIds = []
        let upDateArray = !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.items : []
        checkArrayAlready(upDateArray) &&
            upDateArray.map((val, i) => {
                val.code = val.asset ? val.asset.code : ''
                val.nameEn = val.asset ? val.asset.nameEn : ''
                val.nameTh = val.asset ? val.asset.nameTh : ''
                val.id = val.asset ? val.asset.id : ''
                val.assetId = val.asset ? val.asset.id : ''
                val.reqQty = val.reqQty ? val.reqQty : val.qty ? val.qty : 0
                val.totalInStock = val.asset ? val.asset.totalInStock : 0
                val.orderDate = dayjs(val.orderDate).format('YYYY-MM-DD')
                setIds.push(val.id)
                return val
            })
        this.setState({
            isDafaultData: false,
            assetList: masterAssetArray,
            freezDefault: masterAssetArray,
            canEdit: !_props.isCreate ? _props.documentByID.canEdit : true,
            listSelected: upDateArray,
            assetSelected: setIds,
            isAllAcknowledge:
                !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.isAllAcknowledge : false,
            description: !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.description : ''
        })
        this.checkListData(masterAssetArray)
        this.setState({ isDafaultData: false }, () => {
            this.onReceiveDataButton()
        })
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id ||
            (!this.props.isCreate ? this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setDefaultData()
        }
    }
    onSearchAsset = (searchText) => {
        this.props.onSearchAsset(searchText)
    }
    onSetAssetData = () => {
        let masterAssetArray = checkArrayAlready(this.props.masterAssetType)
            ? this.props.masterAssetType.map((val) => ({
                  ...val,
                  key: val.id,
                  text: val.nameTh,
                  value: val.id,
                  assetId: val.id,
                  currentPrice: 0,
                  price: val.price,
                  orderDate: '',
                  assetCode: val.code,
                  assetDescription:
                      val.descriptionTh && val.descriptionTh.length > 0 ? val.descriptionTh : val.descriptionEn ? val.descriptionEn : '',
                  reqQty: 1
              }))
            : []
        this.setState({ assetList: masterAssetArray, freezDefault: masterAssetArray }, () => {
            this.props.onSuccessSetAsset()
        })
    }
    render() {
        const { allUser, document, documentByID, isCreate, masterAssetType, isCallingAssetData, canEditDocument } = this.props
        const { description, assetList, assetSelected, canEdit, listSelected, isDafaultData, isModalActive } = this.state
        if (checkEqualRequestState(masterAssetType)) {
            return (
                <React.Fragment>
                    <p className="text-center">{t('share.noData')}</p>
                </React.Fragment>
            )
        } else {
            isDafaultData && this.setDefaultData()
            setTimeout(() => {
                isCallingAssetData && this.onSetAssetData()
            }, 2000)
            return (
                <React.Fragment>
                    <div className=" mainForm">
                        <div className="secondForm">
                            <Form>
                                <Form.Group grouped>
                                    <label>{t('generalAdmin.description')}</label>
                                    <TextEditor
                                        name="description"
                                        value={description}
                                        onChangeEditor={this.onChangeEditor}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                                <div className="!mt-8">
                                    <Form.Group className="!flex items-center">
                                        <Button
                                            className="add baseBtn !bg-slate-600"
                                            onClick={this.onClickCallAddAsset}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        >
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiPlus} size={1.2} className="!text-slate-600" />
                                            </div>
                                            <div className="wrapperContentBtn textBtn"> {t('generalAdmin.clickMeForSelectAsset')}</div>
                                        </Button>
                                        {assetSelected.length <= 0 && <span> ({t('generalAdmin.selectBeforSubmit')})</span>}
                                    </Form.Group>
                                </div>
                                <div className="!mt-8">
                                    {checkArrayAlready(listSelected) && (
                                        <Form.Group className={`!border !rounded-md !mx-[1px] p-8 flex flex-wrap w-full`}>
                                            {listSelected.map((asset, i) => {
                                                return (
                                                    <div className="w-full mb-2">
                                                        <div className="flex justify-between w-full">
                                                            <div className="w-[45%]">
                                                                <Form.Field
                                                                    disabled
                                                                    label={t('generalAdmin.assetCode')}
                                                                    control={Input}
                                                                    placeholder={t('generalAdmin.assetCode')}
                                                                    value={asset.assetCode}
                                                                    onChange={this.onChange}
                                                                />
                                                            </div>
                                                            <div className="w-[45%] mx-8">
                                                                <Form.Field
                                                                    disabled
                                                                    label={t('generalAdmin.assetName')}
                                                                    control={Input}
                                                                    placeholder={t('generalAdmin.assetName')}
                                                                    value={asset.nameTh}
                                                                />
                                                            </div>
                                                            <div className="flex justify-center items-end  flex-1">
                                                                <Icon
                                                                    path={mdiTrashCanOutline}
                                                                    size={1.5}
                                                                    className="text-red-500 hover:cursor-pointer mb-4"
                                                                    onClick={
                                                                        !canEdit || (!isCreate && canEditDocument) ? '' : () => this.onDeleteAsset(i)
                                                                    }
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between w-full mt-2">
                                                            <div className="w-[25%] pr-4">
                                                                <Form.Field
                                                                    required
                                                                    control={Input}
                                                                    label={t('generalAdmin.purchaseDate')}
                                                                    type="date"
                                                                    onChange={(e) => this.onChangeValueInItems(e, i)}
                                                                    value={asset.orderDate}
                                                                    name="orderDate"
                                                                     disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                />
                                                            </div>
                                                            <div className="w-[25%] px-4">
                                                                <Form.Field
                                                                    disabled
                                                                    label={t('generalAdmin.assetPrice')}
                                                                    control={Input}
                                                                    placeholder={t('generalAdmin.assetPrice')}
                                                                    value={asset.price}
                                                                />
                                                            </div>
                                                            <div className="w-[25%] px-4">
                                                                <Form.Field
                                                                    label={t('generalAdmin.currentPrice')}
                                                                    control={Input}
                                                                    placeholder={t('generalAdmin.currentPrice')}
                                                                    value={asset.currentPrice}
                                                                     disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    type="number"
                                                                    required
                                                                    name="currentPrice"
                                                                    onChange={(e) => this.onChangeValueInItems(e, i)}
                                                                />
                                                            </div>
                                                            <div className="w-[25%] pl-4">
                                                                <Form.Field
                                                                    label={t('generalAdmin.reqQty') + `${asset.totalInStock} in stock`}
                                                                    control={Input}
                                                                     disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    required
                                                                    placeholder={t('generalAdmin.reqQty')}
                                                                    value={asset.reqQty}
                                                                    type="number"
                                                                    name="reqQty"
                                                                    onChange={(e) => this.onChangeValueInItems(e, i, asset.totalInStock)}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="mt-6">
                                                            <Form.Field
                                                                required
                                                                label={t('generalAdmin.description')}
                                                                control={TextArea}
                                                                placeholder={t('generalAdmin.description')}
                                                                rows="3"
                                                                 disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                name="assetDescription"
                                                                value={asset.assetDescription}
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                            />
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </Form.Group>
                                    )}
                                </div>
                                <hr className="!pb-5" />
                            </Form>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            {!isCreate && (
                                <div>
                                    <CommentDocumentList
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        isCreate={isCreate}
                                        users={allUser}
                                        documentData={documentByID}
                                        addViewer={this.addViewer}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                    <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                </div>
                            )}
                            <ApprovalFlowSelection
                                isCreate={isCreate}
                                users={allUser}
                                documentData={documentByID}
                                approvalFlow={document}
                                setUserApprovalList={this.setUserApprovalList}
                                disabled={!canEdit || (!isCreate && canEditDocument)}
                            />
                            {/* <Form.Group grouped>
                                <label>{t('core.conditionsForRecipients')}</label>
                                <Form.Radio
                                    label={t('core.allAprove')}
                                    name="isAllAcknowledge"
                                    checked={isAllAcknowledge === true}
                                    value={true}
                                    onChange={this.onChange}
                                     disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                <Form.Radio
                                    label={t('core.oneApprove')}
                                    name="isAllAcknowledge"
                                    value={false}
                                    checked={isAllAcknowledge === false}
                                    onChange={this.onChange}
                                     disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group> */}
                            <AssetSelectModal
                                headerText="Assets"
                                datas={assetList}
                                open={isModalActive}
                                onCloseModal={this.onCloseModal}
                                selectAsset={this.onClickAddAsset}
                                onSearchAsset={this.onSearchAsset}
                                disabled={!canEdit || (!isCreate && canEditDocument)}
                            />
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

propertyCutDocumentView.default = {
    users: [],
    onSubmitClick: () => null
}
export default propertyCutDocumentView
