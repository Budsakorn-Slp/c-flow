/* eslint-disable array-callback-return */
// import { Description } from '@material-ui/icons';
import React, { Component } from 'react'
import { translate } from 'react-switch-lang'
import { Form, Checkbox } from 'semantic-ui-react'
import ITtableItem from '../../components/ITtableItem'
import { checkArrayAlready, setDefaultUserDropdown } from '../../../../../constant'
import { getAllCookies } from '../../../../../../lib'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
class itDocument extends Component {
    constructor(props) {
        super(props)
        this.state = {
            User: '',
            description: '',
            propNo: '',
            file: {},
            isFile: false,
            dataFile: [],
            reqUserId: null,
            datas: [],
            userOptions: [],
            agencyCode: null,
            agency: '',
            reason: '',
            isRequestad: false,
            isRequestHardware: false,
            isRequestSoftware: false,
            isDefault: true,
            selectionCheckbox: [],
            idSelectAdded: null,
            isAllAcknowledge: false,
            approvalFlowUser: [],
            canEdit: true,
            adItems: [],
            hwItems: [],
            swItems: [],
            adItemsList: [],
            hwItemsList: [],
            swItemsList: [],
            codeSelected: ''
        }
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeCheckbox = (e, i) => {
        let setChecked = this.state.selectionCheckbox
        setChecked[i] = !setChecked[i]
        this.setState({ selectionCheckbox: setChecked }, () => {
            this.onReceiveDataButton()
        })
    }

    openModalSelectItem = () => {
        this.props.modalSelectItem()
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    setAssetITItems = () => {
        const { allItemAsset } = this.props
        if (checkArrayAlready(allItemAsset && allItemAsset.adAssets)) {
            this.setState({ adItems: allItemAsset.adAssets }, () => {
                this.onReceiveDataButton()
            })
        }
        if (checkArrayAlready(allItemAsset && allItemAsset.hwAssets)) {
            this.setState({ hwItems: allItemAsset.hwAssets }, () => {
                this.onReceiveDataButton()
            })
        }
        if (checkArrayAlready(allItemAsset && allItemAsset.swAssets)) {
            this.setState({ swItems: allItemAsset.swAssets }, () => {
                this.onReceiveDataButton()
            })
        }
    }
    setDefaulData = () => {
        const { assetType, allUser, documentByID, isCreate, allItemAsset } = this.props
        const { user_id } = getAllCookies()
        const userOptions = setDefaultUserDropdown(allUser)

        if (checkArrayAlready(userOptions)) {
            const userTeam = userOptions.filter((val) => val.id === user_id)
            let obj = userTeam[0]
            this.setState({ userOptions: userOptions, agencyCode: obj.team.costCenterId, agency: obj.team.nameTh })
        } else {
            this.setState({ agencyCode: '', agency: '', userOptions: [] })
        }
        if (isCreate && checkArrayAlready(assetType)) {
            let selected = []
            assetType.forEach((element) => {
                selected.push(false)
            })

            this.setState({ selectionCheckbox: selected })
        }
        //set data by id
        if (!isCreate) {
            const document = documentByID && documentByID.document ? documentByID.document : {}
            let selected = [document && document.isRequestHW, document && document.isRequestSW, document && document.isRequestAD]
            this.setState({
                selectionCheckbox: selected,
                adItemsList: document.adAssets,
                hwItemsList: document.hwAssets,
                swItemsList: document.swAssets,
                reason: documentByID && documentByID.document && documentByID.document.reason ? documentByID.document.reason : ''
            })
        }
        this.setState(
            {
                reqUserId: user_id,
                isDefault: false,
                canEdit: !isCreate ? documentByID.canEdit : true
            },
            () => {
                this.setAssetITItems()
                this.onReceiveDataButton()
            }
        )
    }
    onSetDataSelected = (id) => {
        this.props.onSetDataSelected(id)
        this.setState({ idSelectAdded: id }, () => {
            this.onReceiveDataButton()
        })
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    onChangeValue = (name, value, index, assetTypeId) => {
        this.props.onChangeValue(name, value, index, assetTypeId)
    }
    deleteField = (index, code, id) => {
        if (code === 'hw') {
            const list = this.state.hwItemsList.filter((val) => val.id !== id)
            this.setState({ hwItemsList: list }, () => {
                this.onReceiveDataButton()
            })
        } else if (code === 'sw') {
            const list = this.state.swItems.filter((val) => val.id !== id)
            this.setState({ swItems: list }, () => {
                this.onReceiveDataButton()
            })
        } else {
            const list = this.state.adItems.filter((val) => val.id !== id)
            this.setState({ adItems: list }, () => {
                this.onReceiveDataButton()
            })
        }
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    onChangeEditor = (value) => {
        this.setState({ reason: value }, () => {
            this.onReceiveDataButton()
        })
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id ||
            (!this.props.isCreate ? this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setDefaulData()
        }
    }
    setListItems = (datas, listSelect, code) => {
        const updateList = datas.filter((val) => !listSelect.some((e) => val.id === e.id))
        this.props.onClickCallAssetIT(updateList, code)
    }
    onClickCallAssetIT = (code) => {
        this.setState({ codeSelected: code })
        if (code === 'hw') {
            const datas = this.state.hwItems
            const list = this.state.hwItemsList
            this.setListItems(datas, list, code)
        } else if (code === 'sw') {
            const datas = this.state.swItems
            const list = this.state.swItemsList
            this.setListItems(datas, list, code)
        } else {
            const datas = this.state.adItems
            const list = this.state.adItemsList
            this.setListItems(datas, list, code)
        }
    }
    setSelectedData = (defaultData, selected) => {
        let updateData = defaultData
        selected.map((val) => {
            val.assetId = val.id
            val.reqQty = val.totalInStock > 0 ? 1 : 0
            updateData.push(val)
            return val
        })
        updateData = [...new Set(updateData)]
        return updateData
    }
    setDataAfterSelected = () => {
        const { assetSelected } = this.props
        const code = this.state.codeSelected
        let assetSelectedUpdate = assetSelected

        if (code === 'hw') {
            const updateData = this.setSelectedData(this.state.hwItemsList, assetSelectedUpdate)
            this.setState({ hwItemsList: updateData }, () => {
                this.props.onSuccessSetItem()
            })
        } else if (code === 'sw') {
            const updateData = this.setSelectedData(this.state.swItemsList, assetSelectedUpdate)
            this.setState({ swItemsList: updateData }, () => {
                this.props.onSuccessSetItem()
            })
        } else {
            const updateData = this.setSelectedData(this.state.adItemsList, assetSelectedUpdate)
            this.setState({ adItemsList: updateData }, () => {
                this.props.onSuccessSetItem()
            })
        }
        this.onReceiveDataButton()
    }
    render() {
        const { allUser, document, documentByID, isCreate, t, assetType, canEditDocument, onCallingSelectAsset } = this.props
        const { reason, isDefault, selectionCheckbox, canEdit, hwItemsList, adItemsList, swItemsList } = this.state
        console.log('onCallingSelectAsset', onCallingSelectAsset)
        if (isDefault) this.setDefaulData()
        if (onCallingSelectAsset) this.setDataAfterSelected()
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm !p-5">
                        <Form>
                            <Form.Group grouped>
                                <TextEditor
                                    title ={t('โปรดระบุเหตุผลในการขอทำรายการ')}
                                    name="reason"
                                    value={reason}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <label className="afterTextRequire">รายการที่ต้องการขอใช้งาน</label>
                            {/* assetType */}
                            <div className="flex flex-col pt-4">
                                <div>
                                    <div className="flex items-center">
                                        <div>{t('itDocument.hardwareTitle')}</div>
                                        <button
                                            className="ml-4 add baseBtn"
                                            onClick={() => this.onClickCallAssetIT('hw')}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        >
                                            {t('all.add')}
                                        </button>
                                    </div>
                                    <ITtableItem
                                        datas={hwItemsList}
                                        onChangeValue={this.onChangeValue}
                                        deleteField={this.deleteField}
                                        canEdit={!canEdit || (!isCreate && canEditDocument)}
                                        code={'hw'}
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center">
                                        <div>{t('itDocument.softwareTitle')}</div>
                                        <button
                                            className="ml-4 add baseBtn"
                                            onClick={() => this.onClickCallAssetIT('sw')}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        >
                                            {t('all.add')}
                                        </button>
                                    </div>
                                    <ITtableItem
                                        datas={swItemsList}
                                        onChangeValue={this.onChangeValue}
                                        deleteField={this.deleteField}
                                        canEdit={!canEdit || (!isCreate && canEditDocument)}
                                        code={'sw'}
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center">
                                        <div>{t('itDocument.adTitle')}</div>
                                        <button
                                            className="ml-4 add baseBtn"
                                            onClick={() => this.onClickCallAssetIT('ad')}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        >
                                            {t('all.add')}
                                        </button>
                                    </div>
                                    <ITtableItem
                                        datas={adItemsList}
                                        onChangeValue={this.onChangeValue}
                                        deleteField={this.deleteField}
                                        canEdit={!canEdit || (!isCreate && canEditDocument)}
                                        code={'ad'}
                                    />
                                </div>
                            </div>
                            {/* <div className="flex flex-col pt-4">
                                {checkArrayAlready(assetType) &&
                                    assetType.map((asset, i) => {
                                        if (asset.code === 'swAssets' || asset.code === 'adAssets' || asset.code === 'hwAssets') {
                                            return (
                                                <div className={`border-0 transition-all ${selectionCheckbox[i] ? 'doc-card' : ''}`}>
                                                    <div className="flex items-center justify-between">
                                                        <Checkbox
                                                            label={asset.nameTh}
                                                            className="!mb-4"
                                                            checked={selectionCheckbox[i]}
                                                            onChange={(e) => this.onChangeCheckbox(e, i)}
                                                            value={selectionCheckbox[i]}
                                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                                        />
                                                        {selectionCheckbox[i] && (
                                                            <button
                                                                className="add baseBtn "
                                                                onClick={() => this.onSetDataSelected(asset.id)}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                            >
                                                                {t('all.add')}
                                                            </button>
                                                        )}
                                                    </div>
                                                    <div className={`transition-all ${selectionCheckbox[i] ? '' : 'hidden'}`}>
                                                        <ITtableItem
                                                            datas={asset.items}
                                                            onChangeValue={this.onChangeValue}
                                                            deleteField={this.deleteField}
                                                            canEdit={!canEdit}
                                                            code={asset.code}
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        }
                                    })}
                            </div> */}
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
                                canEditDocument
                            />
                            {/* <Form.Group grouped className="!mt-4">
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
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default translate(itDocument)
