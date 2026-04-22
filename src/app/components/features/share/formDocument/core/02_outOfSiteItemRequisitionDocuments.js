/* eslint-disable array-callback-return */
import React from 'react'
import { t } from 'react-switch-lang'
import { Form, Input, TextArea, Select } from 'semantic-ui-react'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { checkEqualRequestState, checkArrayAlready } from '../../../../../constant'
import AssetSelectModal from '../../../documents/views/assetSelectModal'
import { getAllCookies, getDelegateToMe } from '../../../../../../lib'
import { mdiTrashCanOutline, mdiPlus } from '@mdi/js'
import dayjs from 'dayjs'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
import { setDefaultUserDropdown } from '../../../../../constant'
class outOfSiteItemView extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            receiveCompany: '',
            receiveUserId: '',
            tranferUserId: '',
            description: '',
            tranferDate: '',
            propType1: '',
            propType2: '',
            itemAdd: [],
            isDafaultData: true,
            companyOptions: [],
            isAllAcknowledge: false,
            canEdit: true,
            isModalActive: false,
            datas: [],

            file: {},
            userOptions: [],
            tranferCompany: 'ปทุมธานี',
            assetSelected: [],
            listSelected: [],
            receiveAgencyId: '',
            setDataApprovalFlow: [],
            userOptionsSender: []
        }
    }
    onChangeEditor = (value) => {
        this.setState({ description: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    onChangeUserSender = (e, { name, value, checked }) => {
        this.setState({ [name]: value })
        let updateUserOptions = this.props.allUser
        const userTeam = updateUserOptions.filter((val) => val.id === value)
        let obj = userTeam[0]
        this.setState({ agency: obj.team.nameTh, costCenterId: obj.teamId, receiveCompany: obj.companyBranchId }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeUserReceive = (e, { name, value, checked }) => {
        this.setState({ [name]: value })
        let updateUserOptions = this.props.allUser
        const userTeam = updateUserOptions.filter((val) => val.id === value)
        let obj = userTeam[0]
        this.setState({ receiveAgency: obj.team.nameTh, receiveAgencyId: obj.teamId, receiveCompany: obj.companyBranchId }, () => {
            this.onReceiveDataButton()
        })
    }
    onChange = (e, { name, value, checked }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }

    onClickAdd = () => {
        const receiveArray = this.state.assetList.filter((ele) => this.state.assetSelected.includes(ele.id))
        this.setState({ listSelected: receiveArray, assetSelected: [] }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeItem = (e, { name, value, checked }) => {
        this.setState({ qty: { ...this.state.qty, [name]: value } }, () => {
            this.onReceiveDataButton()
        })
    }
    onClickDelete = (id) => {
        const { datas } = this.state

        let bodydel = datas.filter((s) => s.item_Id !== id)

        this.setState({ datas: bodydel }, () => {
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
            data.assetId = data.id
            assetSelected.push(data.id)
            listSelected.push(data)
        }
        this.setState({ assetSelected: assetSelected, listSelected: listSelected }, () => {
            this.onReceiveDataButton()
            this.checkListData(this.state.freezDefault)
        })
    }
    onChangeQty = (e, i, totalInStock) => {
        let { name, value } = e.target
        if (name === 'qty') value = parseInt(value, 10)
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
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    onChangeValueInItems = (e, i, ) => {
        let { name, value } = e.target
        const updatedListSelected = [...this.state.listSelected]
        if (name === 'qty') {
            value = parseInt(value, 10)
            // updatedListSelected[i].qty = Math.min(value, totalInStock)
            updatedListSelected[i].qty = value
        } else {
            updatedListSelected[i][name] = value
        }
        this.setState({ listSelected: updatedListSelected }, () => {
            this.onReceiveDataButton()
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
    setDefaultData = () => {
        // companyOptions
        let _props = this.props
        this.setState({ canEdit: !_props.isCreate && _props.documentByID ? _props.documentByID.canEdit : true })
        let updateCompanyOptions = _props.companyBranchs
        let updateUserOptions = _props.allUser
        const { user_id } = getAllCookies()
        const delegateIds = JSON.parse(getDelegateToMe())
        let userId =
            !_props.isCreate && _props.documentByID && _props.documentByID.document.reqUserId ? _props.documentByID.document.reqUserId : user_id
        let userOptionSelect = [user_id, ...delegateIds, userId]
        userOptionSelect = [...new Set(userOptionSelect)]
        const newOptionsUser = _props.allUser.filter((val) => userOptionSelect.includes(val.id))
        const userOptions = setDefaultUserDropdown(newOptionsUser)

        let userDetail = {}
        let tranferUserId = ''
        if (_props.isCreate) {
            tranferUserId = this.state.tranferUserId ? this.state.tranferUserId : user_id
            const userTeam = updateUserOptions.filter((val) => val.id === tranferUserId)
            let obj = userTeam[0]
            userDetail = {
                costCenterId: obj && obj.teamId ? obj.teamId : '',
                agency: obj && obj.team ? obj.team.nameTh : '',
                reqUserId: tranferUserId,
                companyBranch: obj && obj.companyBranchId ? obj.companyBranchId : ''
            }
            this.setState({
                costCenterId: obj && obj.teamId ? obj.teamId : '',
                agency: obj && obj.team ? obj.team.nameTh : ''
            })
            this.props.setAssetCall(userDetail)
        } else {
            tranferUserId =
                _props.documentByID && _props.documentByID.document && _props.documentByID.document.tranferUser
                    ? _props.documentByID.document.tranferUser.userId
                    : null
            const userTeam = updateUserOptions.filter((val) => val.id === tranferUserId)
            let obj = userTeam[0]
            userDetail = {
                costCenterId: obj && obj.teamId ? obj.teamId : '',
                agency: obj && obj.team ? obj.team.nameTh : '',
                reqUserId: tranferUserId,
                companyBranch: obj && obj.companyBranchId ? obj.companyBranchId : ''
            }
            this.setState({
                costCenterId: obj && obj.teamId ? obj.teamId : '',
                agency: obj && obj.team ? obj.team.nameTh : ''
            })
            this.props.setAssetCall(userDetail)

            const userReciveID =
                _props.documentByID && _props.documentByID.document && _props.documentByID.document.receiveUser
                    ? _props.documentByID.document.receiveUser.userId
                    : null

            const userTeamReceive = updateUserOptions.filter((val) => val.id === userReciveID)
            const objReceive = userTeamReceive[0]
            this.setState({ receiveAgency: objReceive && objReceive.team ? objReceive.team.nameTh : '' })
        }
        checkArrayAlready(updateCompanyOptions) &&
            updateCompanyOptions.map((val) => {
                val.key = val.id
                val.text = val.nameTh
                val.value = val.id
                return val
            })
        checkArrayAlready(updateUserOptions) &&
            updateUserOptions.map((val) => {
                val.key = val.id
                val.text = val.fullNameTH
                val.value = val.id
                return val
            })
        let masterAssetArray = []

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
        let setIds = []
        let upDateArray = !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.assets : []
        let assetArray = []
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
                    assetArray.push(updatedVal)
                }
            })
        }
        this.setState(
            {
                companyOptions: updateCompanyOptions,
                isDafaultData: false,
                userOptions: updateUserOptions,
                userOptionsSender: userOptions,
                assetList: masterAssetArray,
                freezDefault: masterAssetArray,
                tranferUserId: tranferUserId,
                receiveCompany:
                    _props.documentByID && _props.documentByID.document && _props.documentByID.document.receiveUser
                        ? _props.documentByID.document.receiveUser.companyBranch
                        : null,
                receiveUserId:
                    _props.documentByID && _props.documentByID.document && _props.documentByID.document.receiveUser
                        ? _props.documentByID.document.receiveUser.userId
                        : null,
                receiveAgencyId:
                    _props.documentByID && _props.documentByID.document && _props.documentByID.document.receiveUser
                        ? _props.documentByID.document.receiveUser.receiveAgencyId
                        : null,
                description: _props.documentByID && _props.documentByID.document ? _props.documentByID.document.description : '',
                tranferDate:
                    _props.documentByID && _props.documentByID.document ? dayjs(_props.documentByID.document.tranferDate).format('YYYY-MM-DD') : '',
                listSelected: upDateArray,
                assetSelected: setIds
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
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
                  orderDate: '',
                  assetCode: val.code,
                  assetDescription: val.descriptionTh || val.descriptionEn || '',
                  qty: 1,
                  assetNo: '',
                  detail: ''
              }))
            : []
        this.setState({ assetList: masterAssetArray, freezDefault: masterAssetArray }, () => {
            this.props.onSuccessSetAsset()
        })
    }
    render() {
        const { allUser, document, documentByID, isCreate, companyBranchs, masterAssetType, userData, canEditDocument, isCallingAssetData } =
            this.props
        const {
            receiveCompany,
            receiveUserId,
            tranferUserId,
            description,
            tranferDate,
            // propType1,
            // propType2,
            isDafaultData,
            companyOptions,
            userOptions,
            tranferCompany,
            // isAllAcknowledge,
            canEdit,
            isModalActive,
            assetSelected,
            listSelected,
            receiveAgency,
            agency,
            userOptionsSender
        } = this.state
        if (checkEqualRequestState(companyBranchs)) {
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
                                <div className="mb-4 sender">
                                    <p className="mb-2 text-center">{t('core.sender')}</p>
                                    <Form.Field
                                        onChange={this.onChange}
                                        name="tranferCompany"
                                        value={tranferCompany}
                                        control={Input}
                                        label={t('core.company')}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                    <Form.Field
                                        required
                                        control={Select}
                                        label={t('core.sender')}
                                        search
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                        options={userOptionsSender}
                                        name="tranferUserId"
                                        value={tranferUserId}
                                        onChange={this.onChangeUserSender}
                                    />
                                    <Form.Field
                                        control={Input}
                                        label={t('generalAdmin.agency')}
                                        placeholder={t('generalAdmin.agency')}
                                        disabled={true}
                                        value={agency}
                                        required
                                    />
                                </div>
                                <div className="receiver">
                                    <p className="mb-2 text-center">{t('core.recipient')}</p>
                                    <Form.Field
                                        control={Select}
                                        required
                                        label={t('core.company')}
                                        search
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                        options={companyOptions}
                                        name="receiveCompany"
                                        value={receiveCompany}
                                        onChange={this.onChange}
                                    />
                                    <Form.Field
                                        control={Select}
                                        required
                                        label={t('core.recipient')}
                                        search
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                        options={userOptions}
                                        name="receiveUserId"
                                        value={receiveUserId}
                                        onChange={this.onChangeUserReceive}
                                    />

                                    <Form.Field
                                        control={Input}
                                        label={t('generalAdmin.agency')}
                                        placeholder={t('generalAdmin.agency')}
                                        value={receiveAgency}
                                        disabled={true}
                                    />
                                </div>

                                <Form.Group grouped>
                                    <TextEditor
                                        title={t('generalAdmin.description')}
                                        name="description"
                                        value={description}
                                        onChangeEditor={this.onChangeEditor}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                                <Form.Field
                                    control={Input}
                                    required
                                    width={8}
                                    label={t('core.removeDate')}
                                    type="date"
                                    name="tranferDate"
                                    value={tranferDate}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />

                                <Form.Group className="!flex !items-end ">
                                    {/* <Form.Field
                                        control={Select}
                                        required
                                        label={t('core.propertytype')}
                                        name="propType1"
                                        width={8}
                                        value={propType1}
                                        onChange={this.onChange}
                                        options={countryOptions}
                                    />
                                    {propType1 && (
                                        <Form.Field
                                            control={Select}
                                            label={t('core.propertytype')}
                                            name="propType2"
                                            width={8}
                                            value={propType2}
                                            onChange={this.onChange}
                                            options={countryOptions}
                                        />
                                    )} */}
                                    <div className="pl-4">
                                        <Form.Group className="!flex items-center !mb-0">
                                            <Button className="add baseBtn !bg-slate-600" onClick={this.onClickCallAddAsset} disabled={!canEdit}>
                                                <div className="wrapperIconBtn">
                                                    <Icon path={mdiPlus} size={1.2} className="!text-slate-600" />
                                                </div>
                                                <div className="wrapperContentBtn textBtn"> {t('generalAdmin.clickMeForSelectAsset')}</div>
                                            </Button>
                                            {assetSelected.length <= 0 && <span> ({t('generalAdmin.selectBeforSubmit')})</span>}
                                        </Form.Group>
                                    </div>
                                </Form.Group>
                                <div className="!mt-8 ">
                                    {checkArrayAlready(listSelected) && (
                                        <Form.Group className={`!border !rounded-md !mx-[1px] p-8 flex flex-wrap `}>
                                            {listSelected.map((asset, i) => {
                                                return (
                                                    <div className="w-full p-2 mb-2 bg-gray-200 border-b rounded-md lg:p-4 lg:mb-4">
                                                        <div className="flex justify-between w-full">
                                                            <div className="w-[45%]">
                                                                <Form.Field
                                                                    disabled
                                                                    label={t('generalAdmin.assetCode')}
                                                                    control={Input}
                                                                    placeholder={t('generalAdmin.assetCode')}
                                                                    value={asset.code}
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
                                                            <div className="flex items-end justify-center flex-1">
                                                                <button
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    onClick={() => this.onDeleteAsset(i)}
                                                                >
                                                                    <Icon
                                                                        path={mdiTrashCanOutline}
                                                                        size={1.5}
                                                                        className="mb-4 text-red-500 hover:cursor-pointer"
                                                                    />
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between w-full mt-2">
                                                            <div className="w-[25%] pr-4">
                                                                <Form.Field
                                                                    label={t('generalAdmin.assetNo')}
                                                                    control={Input}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    required
                                                                    placeholder={t('generalAdmin.assetNo')}
                                                                    value={asset.assetNo}
                                                                    name="assetNo"
                                                                    onChange={(e) => this.onChangeValueInItems(e, i)}
                                                                />
                                                            </div>
                                                            <div className="w-[25%] px-4">
                                                                <Form.Field
                                                                    label={t('core.serialNumber')}
                                                                    control={Input}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    required
                                                                    placeholder={t('core.serialNumber')}
                                                                    value={asset.serialNumber}
                                                                    name="serialNumber"
                                                                    onChange={(e) => this.onChangeValueInItems(e, i)}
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
                                                            <div className="w-[25%] pl-4">
                                                                <Form.Field
                                                                    label={t('generalAdmin.reqQty')}
                                                                    // label={t('generalAdmin.reqQty') + `${asset.totalInStock} in stock`}
                                                                    control={Input}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    required
                                                                    placeholder={t('generalAdmin.reqQty')}
                                                                    value={asset.qty}
                                                                    type="number"
                                                                    name="qty"
                                                                    onChange={(e) => this.onChangeValueInItems(e, i, asset.totalInStock)}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="mt-6">
                                                            <Form.Field
                                                                required
                                                                label={t('generalAdmin.detail')}
                                                                control={TextArea}
                                                                placeholder={t('generalAdmin.detail')}
                                                                rows="3"
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                name="detail"
                                                                value={asset.detail}
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                            />
                                                        </div>
                                                        <div className="mt-6">
                                                            <Form.Field
                                                                required
                                                                label={t('generalAdmin.assetDesTH')}
                                                                control={TextArea}
                                                                placeholder={t('generalAdmin.assetDesTH')}
                                                                rows="3"
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                name="assetDescriptionTh"
                                                                value={asset.assetDescriptionTh}
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                            />
                                                        </div>
                                                        <div className="mt-6">
                                                            <Form.Field
                                                                required
                                                                label={t('generalAdmin.assetDesEN')}
                                                                control={TextArea}
                                                                placeholder={t('generalAdmin.assetDesEN')}
                                                                rows="3"
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                name="assetDescriptionEn"
                                                                value={asset.assetDescriptionEn}
                                                                onChange={(e) => this.onChangeValueInItems(e, i)}
                                                            />
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </Form.Group>
                                    )}
                                </div>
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
                                    disabled={!canEdit}
                                />
                                <Form.Radio
                                    label={t('core.oneApprove')}
                                    name="isAllAcknowledge"
                                    value={false}
                                    checked={isAllAcknowledge === false}
                                    onChange={this.onChange}
                                    disabled={!canEdit}
                                />
                            </Form.Group> */}
                            <AssetSelectModal
                                headerText="Assets"
                                datas={masterAssetType}
                                open={isModalActive}
                                onCloseModal={this.onCloseModal}
                                selectAsset={this.onClickAddAsset}
                                onSearchAsset={this.onSearchAsset}
                            />
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}
outOfSiteItemView.default = {
    users: [],
    onSubmitClick: () => null
}
export default outOfSiteItemView
