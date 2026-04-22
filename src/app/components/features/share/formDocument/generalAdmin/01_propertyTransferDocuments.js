import React from 'react'
import { t } from 'react-switch-lang'
import { Form, Input, Table, Select } from 'semantic-ui-react'
import { checkArrayAlready, checkEqualRequestState } from '../../../../../constant'
import Icon from '@mdi/react'
import { mdiTrashCanOutline, mdiPlus } from '@mdi/js'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import CommentDocumentList from '../../components/commentDocumentList'
import AssetSelectModal from '../../../documents/views/assetSelectModal'
import Button from '@material-ui/core/Button'
class propertyTransferDocumentsView extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            depatranprop: '',
            receiveTeamId: '',
            date: '',
            isConsent: false,
            username: '',
            file: [],
            dataFile: [],
            isDafaultData: true,
            assetList: [],
            assetSelected: [],
            listSelected: [],
            approvalFlowUser: [],
            arrayTeam: [],
            canEdit: true,
            isAllAcknowledge: false,
            isModalActive: false
        }
    }
    onChange = (e, { name, value, checked }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
        if (name === 'isConsent') {
            this.setState({ [name]: !value }, () => {
                this.onReceiveDataButton()
            })
        }
    }
    selectedAsset = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onClickAdd = () => {
        let assetSelected = this.state.assetSelected
        let assetList = this.state.assetList
        const receiveArray = assetList.filter((ele) => assetSelected.some((e) => ele.id === e))
        this.setState({ listSelected: receiveArray, assetSelected: [] }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeQty = (e, i, totalInStock) => {
        let { name, value } = e.target
        if (name === 'reqQty') value = parseInt(value, 10)
        const { listSelected } = this.state
        const updatedListSelected = [...listSelected]
        // updatedListSelected[i][name] = Math.min(value, totalInStock)
        updatedListSelected[i][name] = value
        this.setState({ listSelected: updatedListSelected }, () => {
            this.onReceiveDataButton()
        })
    }
    onDeleteAset = (i) => {
        const { listSelected } = this.state
        const updatedListSelected = [...listSelected]
        updatedListSelected.splice(i, 1)
        this.setState({ listSelected: updatedListSelected }, () => {
            this.onReceiveDataButton()
        })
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
                  reqQty: 1
              }))
            : []
        let arrayTeam = checkArrayAlready(_props.teams)
            ? _props.teams.map((val, i) => ({
                  ...val,
                  key: val.id,
                  text: val.nameTh,
                  value: val.id
              }))
            : []
        let upDateArray = !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.items : []
        // checkArrayAlready(upDateArray) &&
        //     upDateArray.map((val, i) => {
        //         val.code = val.asset ? val.asset.code : ''
        //         val.nameEn = val.asset ? val.asset.nameEn : ''
        //         val.nameTh = val.asset ? val.asset.nameTh : ''
        //         val.id = val.asset ? val.asset.id : ''
        //         val.assetId = val.asset ? val.asset.id : ''
        //         val.reqQty = val.reqQty ? val.reqQty : val.qty ? val.qty : 0
        //         val.totalInStock = val.asset ? val.asset.totalInStock : 0
        //         return val
        //     })
        this.setState(
            {
                isDafaultData: false,
                assetList: masterAssetArray,
                freezDefault: masterAssetArray,
                arrayTeam: arrayTeam,
                canEdit: !_props.isCreate ? _props.documentByID.canEdit : true,
                receiveTeamId:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.receiveTeamId : '',
                listSelected: upDateArray,
                isAllAcknowledge:
                    !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.isAllAcknowledge : false,
                isConsent: !_props.isCreate && _props.documentByID && _props.documentByID.document ? _props.documentByID.document.isConsent : false
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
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
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    onClickCallAddAsset = (data) => {
        this.setState({ isModalActive: true })
    }
    onCloseModal = () => {
        this.setState({ isModalActive: false })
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
                  reqQty: 1
              }))
            : []
        this.setState({ assetList: masterAssetArray, freezDefault: masterAssetArray }, () => {
            this.props.onSuccessSetAsset()
        })
    }
    render() {
        const { allUser, document, documentByID, isCreate, masterAssetType, userData, teams, isCallingAssetData, canEditDocument } = this.props
        const { receiveTeamId, isConsent, isDafaultData, assetList, assetSelected, listSelected, arrayTeam, canEdit, isModalActive } = this.state
        if (checkEqualRequestState(masterAssetType) || checkEqualRequestState(teams)) {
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
                                {/* <Form.Field
                                    required
                                    control={Input}
                                    label={t('generalAdmin.date')}
                                    width={3}
                                    type="date"
                                    onChange={this.onChange}
                                    value={date}
                                    name="date"
                                />
                                <hr className="Line" /> */}
                                <div className="!mt-8">
                                    <Form.Group widths="equal">
                                        <Form.Field
                                            control={Input}
                                            label={t('generalAdmin.departmentTranferAssest')}
                                            value={userData.agency}
                                            onChange={this.onChange}
                                            disabled={true}
                                        />

                                        <Form.Field
                                            required
                                            control={Select}
                                            label={t('generalAdmin.departmentReceivesProp')}
                                            placeholder=""
                                            options={arrayTeam}
                                            name="receiveTeamId"
                                            value={receiveTeamId}
                                            search
                                            onChange={this.onChange}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    </Form.Group>
                                </div>
                                <p className=" !text-[16px] !font-bold !text-black ">{t('generalAdmin.specifyItem')}</p>
                                <div className="!mt-8">
                                    {/* <Form.Group className="!flex items-center">
                                        <Form.Field
                                            required
                                            control={Select}
                                            search
                                            name="assetSelected"
                                            value={assetSelected}
                                            onChange={this.selectedAsset}
                                            options={assetList}
                                            width={10}
                                            fluid
                                            multiple
                                            selection
                                            clearable
                                             disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                        <button
                                            className=" add  self-end baseBtn"
                                            onClick={this.onClickAdd}
                                            disabled={!assetSelected || !assetSelected.length > 0 || !canEdit}
                                        >
                                            {t('generalAdmin.add')}
                                        </button>
                                    </Form.Group> */}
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
                                    <AssetSelectModal
                                        headerText="Assets"
                                        datas={assetList}
                                        open={isModalActive}
                                        onCloseModal={this.onCloseModal}
                                        selectAsset={this.onClickAddAsset}
                                        onSearchAsset={this.onSearchAsset}
                                    />
                                </div>
                                <div className="!mt-8">
                                    {checkArrayAlready(listSelected) && (
                                        <Form.Group className={`!border !rounded-md !mx-[1px]`}>
                                            <Table>
                                                <Table.Header>
                                                    <Table.Row>
                                                        <Table.HeaderCell width={4}>{'Code'}</Table.HeaderCell>
                                                        <Table.HeaderCell width={4}>{'Asset name'}</Table.HeaderCell>
                                                        <Table.HeaderCell width={2} textAlign="center">
                                                            {'Qty'}
                                                        </Table.HeaderCell>
                                                        <Table.HeaderCell width={2} textAlign="center">
                                                            {'Action'}
                                                        </Table.HeaderCell>
                                                    </Table.Row>
                                                </Table.Header>
                                                {listSelected.map((asset, i) => {
                                                    console.log('assetassetasset', asset)
                                                    return (
                                                        <Table.Body key={i}>
                                                            <Table.Row>
                                                                <Table.Cell width={4}>{asset.code ? asset.code : '-'}</Table.Cell>
                                                                <Table.Cell width={4}>{asset.nameTh ? asset.nameTh : '-'}</Table.Cell>
                                                                <Table.Cell className="truncate" width={2} textAlign="center">
                                                                    <input
                                                                        onChange={(e) => this.onChangeQty(e, i, asset.totalInStock)}
                                                                        type="number"
                                                                        name="reqQty"
                                                                        min={0}
                                                                        max={asset.totalInStock}
                                                                        value={asset.reqQty}
                                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    />
                                                                    {/* <div className="text-base text-gray-600">{`${asset.totalInStock}   items in stock`}</div> */}
                                                                </Table.Cell>
                                                                <Table.Cell width={2} textAlign="center">
                                                                    <div className="flex justify-center items-center">
                                                                        <Icon
                                                                            path={mdiTrashCanOutline}
                                                                            size={1.5}
                                                                            className="text-red-500 hover:cursor-pointer"
                                                                            onClick={
                                                                                !canEdit || (!isCreate && canEditDocument)
                                                                                    ? ''
                                                                                    : () => this.onDeleteAset(i)
                                                                            }
                                                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                        />
                                                                    </div>
                                                                </Table.Cell>
                                                            </Table.Row>
                                                        </Table.Body>
                                                    )
                                                })}
                                            </Table>
                                        </Form.Group>
                                    )}
                                </div>
                                <Form.Checkbox
                                    label={t('generalAdmin.tranferApprove')}
                                    value={isConsent}
                                    name="isConsent"
                                    checked={isConsent}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                {/* <UploadFileFormByForm
                                    setData={this.onSetFile}
                                    onClickAddFile={this.onClickAddFile}
                                    dataTable={dataFile}
                                    delFile={this.delFile}
                                /> */}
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
                                        // disabled={!canEdit || (!isCreate && canEditDocument)}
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
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

propertyTransferDocumentsView.default = {
    users: [],
    onSubmitClick: () => null
}
export default propertyTransferDocumentsView
