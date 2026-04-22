import React from 'react'
import { translate, t } from 'react-switch-lang'
import { Input, Form, Button, Select, TextArea } from 'semantic-ui-react'
import Icon from '@mdi/react'
import { mdiPlus, mdiTrashCanOutline } from '@mdi/js'
import { checkArrayAlready } from '../../../../../constant'
import TextEditor from '../../components/textEditor'
import AssetSelectModal from '../../../documents/views/assetSelectModal'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import CommentDocumentList from '../../components/commentDocumentList'
import { checkEqualRequestState } from '../../../../../constant'
import dayjs from 'dayjs'

// project and purpost พี่วัชบอกว่าเขาไม่ใช้แล้ว
class BudgetCheckPurchaseRequest extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            branch: '',
            agency: '',
            reqName: '',
            reqDate: '',
            purpose: 'nn2',
            projectId: '',
            description: '',
            venderId: '',
            teamId: '',
            companyAddress: 'nn3',
            companyBranchId: '',
            currencyId: '',
            item: '',
            request: '',
            file: [],
            dataFile: [],
            isFile: false,
            isModalActive: false,
            assetList: [],
            canEdit: true,
            isDefaultData: true,
            assetSelected: [],
            listSelected: [],
            setDataApprovalFlow: [],
            totalItems: 0,
            total: 0,
            totalBeforeDiscount: 0,
            discountNumber: 0,
            discountPercent: 0
        }
    }
    onChangePeople = (e, { name, value }) => {
        this.setState({ [name]: value })
        this.setValue()
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    setValue = () => {
        this.setState({ people: !this.state.people })
    }
    onChangeEditor = (value) => {
        this.setState({ description: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    onClickSubmit = () => {}
    onClickAddFile = () => {
        const { file } = this.state
        let data23 = this.state.dataFile
        data23.push(file)

        this.setState({ dataFile: data23 })
    }
    delFile = (indexx) => {
        const { dataFile } = this.state
        let datas2 = dataFile.filter((s, i) => i !== indexx)
        this.setState({ dataFile: datas2 })
    }
    onSetFile = (datas) => {
        this.setState({ file: datas[datas.length - 1] })
    }
    onClickCallAddAsset = (data) => {
        this.setState({ isModalActive: true })
    }
    onCloseModal = () => {
        this.setState({ isModalActive: false })
    }
    checkListData = (assets) => {
        const updateArray = assets.filter((ele) => !this.state.assetSelected.find((val) => val === ele.id))
        this.setState({ assetList: updateArray, freezDefault: assets }, () => {
            this.onReceiveDataButton()
        })
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    converDropdown = (datas) => {
        let list = checkArrayAlready(datas)
            ? datas.map((val) => {
                  val.key = val.id
                  val.value = val.id
                  val.text = val.nameTh
                  return val
              })
            : []
        return list
    }
    onClickAddAsset = (data) => {
        let assetSelected = this.state.assetSelected
        let listSelected = this.state.listSelected
        if (data && !assetSelected.includes(data.id)) {
            data.assetId = data.id
            assetSelected.push(data.id)
            listSelected.push(data)
        }
        this.setState({ assetSelected: assetSelected, listSelected: listSelected }, () => {
            this.onReceiveDataButton()
            this.checkListData(this.state.freezDefault)
        })
    }
    onChangeValueInItems = (e, i, totalInStock) => {
        let { name, value } = e.target
        const updatedListSelected = [...this.state.listSelected]
        if (name === 'pricePerPeice' || name === 'qty' || name === 'discountPercent') {
            updatedListSelected[i][name] = value
            let total = parseInt(updatedListSelected[i].pricePerPeice) * parseInt(updatedListSelected[i].qty)
            console.log('total', total)
            if (isNaN(total)) total = updatedListSelected[i].pricePerPeice

            let discount = updatedListSelected[i].discountPercent ? total - total * (updatedListSelected[i].discountPercent / 100) : 0
            console.log('discount', discount)
            // updatedListSelected[i].total = parseFloat(discount).toFixed(2)
            updatedListSelected[i].total = total
            updatedListSelected[i].totalBeforeDiscount = total
            updatedListSelected[i].discountNumber = parseFloat(total - discount).toFixed(2)
        } else {
            updatedListSelected[i][name] = value
        }
        this.setState({ listSelected: updatedListSelected }, () => {
            this.calculateSummaryOfTotal()
        })
        // updatedListSelected[i][name] = value
    }
    calculateSummaryOfTotal = () => {
        const listSelected = [...this.state.listSelected]
        let total = 0
        let totalBeforeDiscount = 0
        let discountPercent = this.state.discountPercent
        if (checkArrayAlready(listSelected)) {
            listSelected.map((val) => {
                total = parseFloat(total) + parseFloat(val.total)
            })
        }
        totalBeforeDiscount = total
        let discount = total - total * (discountPercent / 100)
        this.setState(
            {
                total: discount.toFixed(2),
                totalBeforeDiscount: totalBeforeDiscount ? totalBeforeDiscount.toFixed(2) : 0,
                discountNumber: (total - discount).toFixed(2)
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    onChangeDiscountPercent = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.calculateSummaryOfTotal()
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
    checkListData = (assets) => {
        const updateArray = assets.filter((ele) => !this.state.assetSelected.find((val) => val === ele.id))
        this.setState({ assetList: updateArray, freezDefault: assets }, () => {
            this.onReceiveDataButton()
        })
    }
    setDefaultData = () => {
        let _props = this.props
        let masterAssetArray = []
        let setIds = []
        let upDateArray = !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.items : []
        if (checkArrayAlready(_props.masterAssetType)) {
            masterAssetArray = _props.masterAssetType.map((val) => {
                return {
                    ...val,
                    key: val.id,
                    text: val.nameTh,
                    value: val.id,
                    assetId: val.id,
                    currentPrice: 0,
                    orderDate: '',
                    assetCode: val.code,
                    assetDescription: val.descriptionTh || val.descriptionEn || '',
                    qty: 1,
                    assetNo: '',
                    detail: ''
                }
            })
        }
        if (checkArrayAlready(upDateArray)) {
            upDateArray.forEach((val) => {
                const ele = !checkEqualRequestState(_props.masterAssetType) ? _props.masterAssetType.find((ele) => ele.id === val.assetId) : null

                if (ele) {
                    const { nameEn, nameTh, code, totalInStock } = ele
                    const { asset, qty, assetNo, serialNumber, assetDescriptionTh, assetDescriptionEn } = val

                    const updatedVal = {
                        ...val,
                        nameEn: nameEn || '',
                        nameTh: nameTh || '',
                        assetCode: code || '',
                        totalInStock: totalInStock || 0,
                        code: asset || '',
                        qty: qty || 0,
                        assetNo: assetNo || 0,
                        serialNumber: serialNumber || 0,
                        assetDescriptionTh: assetDescriptionTh || '',
                        assetDescriptionEn: assetDescriptionEn || ''
                    }

                    setIds.push(val.id)
                }
            })
        }
        this.setState(
            {
                assetList: masterAssetArray,
                freezDefault: masterAssetArray,
                isDefaultData: false,
                assetSelected: setIds,
                listSelected: upDateArray,

                venderId:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document && _props.documentByID.document.venderId
                        ? _props.documentByID.document.venderId.id
                        : '',
                reqDate:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document
                        ? dayjs(_props.documentByID.document.reqDate).format('YYYY-MM-DD')
                        : '',
                reqName: !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.reqName : '',
                projectId: !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.venderId : '',
                teamId:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document && _props.documentByID.document.teamId
                        ? _props.documentByID.document.teamId.id
                        : '',
                companyBranchId:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document && _props.documentByID.document.companyBranchId
                        ? _props.documentByID.document.companyBranchId.id
                        : '',
                currencyId:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document && _props.documentByID.document.currencyId
                        ? _props.documentByID.document.currencyId.id
                        : '',
                description: !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.description : '',

                discountPercent:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.discountPercent : 0,
                total: !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.total : 0,
                totalBeforeDiscount:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.totalBeforeDiscount : 0,
                discountNumber:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.discountNumber : 0
            },
            () => {
                this.onReceiveDataButton()
            }
        )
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
        const {
            venders,
            allTeams,
            companyBranchs,
            currency,
            allUser,
            isCreate,
            documentByID,
            document,
            projectOption,
            isCallingAssetData,
            canEditDocument
        } = this.props
        let venderList = checkArrayAlready(venders)
            ? venders.map((val) => {
                  val.key = val.id
                  val.value = val.id
                  val.text = val.fullnameTh
                  return val
              })
            : []
        let projectList = checkArrayAlready(projectOption)
            ? projectOption.map((val) => {
                  val.key = val.id
                  val.value = val.id
                  val.text = val.projectName
                  return val
              })
            : []
        let currencyList = checkArrayAlready(currency)
            ? currency.map((val) => {
                  val.key = val.id
                  val.value = val.id
                  val.text = `${val.nameTh} (${val.descriptionTh})`
                  return val
              })
            : []
        let teamList = this.converDropdown(allTeams)
        let companyBranch = this.converDropdown(companyBranchs)

        const {
            description,
            reqName,
            reqDate,
            venderId,
            teamId,
            companyBranchId,
            currencyId,
            item,
            isModalActive,
            assetList,
            canEdit,
            listSelected,
            isDefaultData,
            projectId,
            total,
            discountNumber,
            discountPercent,
            totalBeforeDiscount
        } = this.state
        if (isDefaultData) this.setDefaultData()
        setTimeout(() => {
            isCallingAssetData && this.onSetAssetData()
        }, 2000)
        return (
            <React.Fragment>
                <div className=" mainForm">
                    <div className="secondForm">
                        <Form>
                            <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.purchaseName')}
                                    width={8}
                                    placeholder={t('purchase.purchaseName')}
                                    name="reqName"
                                    value={reqName}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />

                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.dateRequested')}
                                    name="reqDate"
                                    value={reqDate}
                                    width={8}
                                    placeholder={t('purchase.dateRequested')}
                                    onChange={this.onChange}
                                    type="date"
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            {/* <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('purchase.purpose')}
                                    width={8}
                                    name="purpose"
                                    value={purpose}
                                    placeholder={t('purchase.purpose')}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />

                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('purchase.project')}
                                    width={8}
                                    name="project"
                                    value={project}
                                    placeholder="Nothing Selected"
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />
                            </Form.Group> */}
                            <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Select}
                                    search
                                    label={t('purchase.vendorAccount')}
                                    width={8}
                                    name="venderId"
                                    value={venderId}
                                    placeholder={t('purchase.vendorAccount')}
                                    onChange={this.onChange}
                                    options={venderList}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                <Form.Field
                                    required
                                    control={Select}
                                    search
                                    label={t('purchase.costcentor')}
                                    width={8}
                                    name="teamId"
                                    value={teamId}
                                    placeholder={t('purchase.costcentor')}
                                    onChange={this.onChange}
                                    options={teamList}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Select}
                                    search
                                    label={t('purchase.site')}
                                    width={8}
                                    placeholder={t('purchase.site')}
                                    name="companyBranchId"
                                    value={companyBranchId}
                                    onChange={this.onChange}
                                    options={companyBranch}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                {/* <Form.Field
                                    required
                                    control={Select}
                                    label={t('purchase.companyAddress')}
                                    width={8}
                                    name="companyAddress"
                                    value={companyAddress}
                                    placeholder={t('purchase.companyAddress')}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                /> */}
                                <Form.Field
                                    required
                                    control={Select}
                                    search
                                    label={t('purchase.currency')}
                                    width={8}
                                    name="currencyId"
                                    value={currencyId}
                                    placeholder={t('purchase.currency')}
                                    onChange={this.onChange}
                                    options={currencyList}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Select}
                                    search
                                    label={t('purchase.project')}
                                    width={8}
                                    name="projectId"
                                    value={projectId}
                                    placeholder={t('purchase.project')}
                                    onChange={this.onChange}
                                    options={projectList}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <hr className="mb-8 mt-5" />
                            <Form.Group grouped>
                                <label>{t('purchase.description')}</label>
                                <TextEditor
                                    name="description"
                                    value={description}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                    placeholder={`${t('purchase.description')}`}
                                />
                            </Form.Group>
                            <hr />
                            <div className="!mt-8">
                                <Form.Group className="!flex items-center">
                                    <Button
                                        className="add baseBtn !bg-slate-600 !flex"
                                        onClick={this.onClickCallAddAsset}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    >
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiPlus} size={1.2} className="!text-slate-600" />
                                        </div>
                                        <div className="wrapperContentBtn textBtn"> {t('generalAdmin.clickMeForSelectAsset')}</div>
                                    </Button>
                                    {/* {assetSelected.length <= 0 && <span> ({t('generalAdmin.selectBeforSubmit')})</span>} */}
                                </Form.Group>
                            </div>
                            <div className="!mt-8">
                                {checkArrayAlready(listSelected) && (
                                    <Form.Group className={`!border !rounded-md !mx-[1px] p-8 flex flex-wrap`}>
                                        {listSelected.map((asset, i) => {
                                            return (
                                                <div className="w-full border-b pb-4 mb-4 bg-white rounded-md p-4">
                                                    <div className="flex justify-between w-full ">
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
                                                        <div className="w-[40%] pr-4">
                                                            <Form.Field
                                                                label={t('generalAdmin.spec')}
                                                                control={Input}
                                                                placeholder={t('generalAdmin.spec')}
                                                                value={asset.spec}
                                                                name="spec"
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                            />
                                                        </div>
                                                        <div className="w-[20%] px-4">
                                                            <Form.Field
                                                                label={t('generalAdmin.pricePerPeice')}
                                                                control={Input}
                                                                placeholder={t('generalAdmin.pricePerPeice')}
                                                                value={asset.pricePerPeice}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                type="number"
                                                                required
                                                                name="pricePerPeice"
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                            />
                                                        </div>
                                                        <div className="w-[20%] pl-4">
                                                            <Form.Field
                                                                label={t('generalAdmin.reqQty')}
                                                                control={Input}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                required
                                                                placeholder={t('generalAdmin.reqQty')}
                                                                value={asset.qty}
                                                                type="number"
                                                                name="qty"
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                            />
                                                        </div>
                                                        <div className="w-[20%] pl-4">
                                                            <Form.Field
                                                                label={t('generalAdmin.total')}
                                                                control={Input}
                                                                required
                                                                placeholder={t('generalAdmin.total')}
                                                                value={asset.total}
                                                                type="number"
                                                                name="total"
                                                                disabled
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
                            <div className="flex justify-between w-full mt-2">
                                <div className="w-[25%] pr-4">
                                    <Form.Field
                                        label={t('generalAdmin.totalBeforeDiscount')}
                                        control={Input}
                                        placeholder={t('generalAdmin.totalBeforeDiscount')}
                                        value={totalBeforeDiscount}
                                        disabled
                                        type="number"
                                        required
                                        name="totalBeforeDiscount"
                                    />
                                </div>
                                <div className="w-[25%] pr-4">
                                    <Form.Field
                                        label={t('generalAdmin.discountPercent')}
                                        control={Input}
                                        placeholder={t('generalAdmin.discountPercent')}
                                        value={discountPercent}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                        type="number"
                                        required
                                        name="discountPercent"
                                        onChange={this.onChangeDiscountPercent}
                                    />
                                </div>
                                <div className="w-[25%] px-4">
                                    <Form.Field
                                        label={t('generalAdmin.discountNumber')}
                                        control={Input}
                                        placeholder={t('generalAdmin.discountNumber')}
                                        value={discountNumber}
                                        //  disabled={!canEdit || (!isCreate && canEditDocument)}
                                        type="number"
                                        disabled
                                        required
                                        name="discountNumber"
                                    />
                                </div>
                                <div className="w-[25%] px-4">
                                    <Form.Field control={Input} name="total" value={total} label="รวม" disabled={true} />
                                </div>
                            </div>
                            <AssetSelectModal
                                headerText="Assets"
                                datas={assetList}
                                open={isModalActive}
                                onCloseModal={this.onCloseModal}
                                selectAsset={this.onClickAddAsset}
                                onSearchAsset={this.onSearchAsset}
                            />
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
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
BudgetCheckPurchaseRequest.defaultProps = {}
export default translate(BudgetCheckPurchaseRequest)
