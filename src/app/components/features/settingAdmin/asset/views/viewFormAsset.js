/* eslint-disable no-useless-escape */
import React from 'react'
import { translate } from 'react-switch-lang'
import { Form, Input, Select, Checkbox } from 'semantic-ui-react'
import TrueActionButton from '../../../share/button/trueActionButton'
import FalseActionButton from '../../../share/button/falseActionButton'
import { dateTimeFormat, teamId } from '../../../../../constant'
import moment from 'moment'
import ButtonFooter from '../../component/buttonFooter'

class ViewFormAsset extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.props.data
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        let inputValue = 0
        // if (name === "isRent") {
        //     newValue = checked
        // }
        switch (name) {
            case 'isRent':
                newValue = checked
                break
            case 'pricePerItem':
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || ''
                newValue = inputValue
                break
            case 'price':
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || ''
                newValue = inputValue
                break
            case 'itemQty':
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || ''
                newValue = inputValue
                break
            case 'documentTotalPrice':
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || ''
                newValue = inputValue
                break
            default:
                break
        }
        this.setState({ [name]: newValue })
    }

    submitData = () => {
        const { isUpdate, isCreate } = this.props
        const {
            nameEn,
            nameTh,
            code,
            descriptionTh,
            descriptionEn,
            assetTypeId,
            price,
            itemQty,
            unit,
            refDocumentNo,
            documentTotalPrice,
            serialNumber,
            documentOrderDate,
            isRent,
            pricePerItem,
            isNewAsset,
            expireRentDate
        } = this.state

        let submitData = {}
        let bodyInfo = {
            nameEn: nameEn ? nameEn : '',
            nameTh: nameTh ? nameTh : '',
            code: code ? code : '',
            descriptionTh: descriptionTh ? descriptionTh : '',
            descriptionEn: descriptionEn ? descriptionEn : '',
            assetTypeId: assetTypeId ? assetTypeId : '',
            ownerTeamId: teamId
        }
        // console.log("update bodyInfo", bodyInfo)

        let bodyPrice = {
            code: code ? code : '',
            assetTypeId: assetTypeId ? assetTypeId : '',
            ownerTeamId: teamId,
            price: Array.isArray(price) && price.length > 0 ? parseInt(price[0], 10) : 0,
            itemQty: Array.isArray(itemQty) && itemQty.length > 0 ? parseInt(itemQty[0], 10) : 0,
            pricePerItem: Array.isArray(pricePerItem) && pricePerItem.length > 0 ? parseInt(pricePerItem[0], 10) : 0,
            unit: unit ? unit : '',
            refDocumentNo: refDocumentNo ? refDocumentNo : '',
            documentTotalPrice: Array.isArray(documentTotalPrice) && documentTotalPrice.length > 0 ? parseInt(documentTotalPrice[0], 10) : 0,
            serialNumber: serialNumber ? serialNumber : '',
            documentOrderDate: documentOrderDate ? moment(documentOrderDate).format(dateTimeFormat.dateApi) : '',
            isRent: isRent ? isRent : false,
            expireRentDate: expireRentDate ? expireRentDate : ''
        }
        // console.log("update bodyInfo", bodyPrice)

        if (isCreate) {
            submitData = Object.assign({}, bodyInfo, bodyPrice)
        } else if (isNewAsset) {
            submitData = Object.assign({}, bodyInfo, bodyPrice)
            // console.log("submitData", submitData)
        } else if (isUpdate) {
            submitData = Object.assign({}, bodyInfo)
            // console.log("submitData", submitData)
        } else {
            submitData = Object.assign({}, bodyPrice)
            // console.log("submitData", submitData)
        }
        // console.log("isCreate", isCreate)
        // console.log("isCreate", isNewAsset)
        // console.log("isCreate", isUpdate)
        // console.log("isCreate", submitData)
        this.props.submitData(submitData)
    }

    searchItem = () => {
        const { searchItemDatas } = this.state
        if (Array.isArray(searchItemDatas) && searchItemDatas.length > 0) {
            this.onSearchData(searchItemDatas)
        } else {
            this.setState({ isLoadAndSearchFirstTimes: true })
            this.props.getData(this.getDataSuccess)
        }
    }

    clearSearchItem = () => {
        let body = {
            nameEn: '',
            nameTh: '',
            code: '',
            descriptionTh: '',
            descriptionEn: '',
            assetTypeId: '',
            unit: ''
        }
        this.setState({ dataFind: {}, isItemAlready: false, ...body })
    }

    _handleKeyDown = (e) => {
        const { code } = this.state
        if (e.key === 'Enter' && code) {
            this.searchItem()
        }
    }

    getDataSuccess = (res) => {
        console.log('getDataSuccess', res)
        if (res && res.result) {
            const datas = Array.isArray(res.datas) && res.datas.length > 0 ? res.datas : []
            this.setState({ isLoadAndSearchFirstTimes: false, searchItemDatas: datas })
            this.onSearchData(datas)
        }
    }

    onSearchData = (datas) => {
        const { code } = this.state
        const dataFind = Array.isArray(datas) && datas.length > 0 ? datas.find((b) => b.code === code) : null
        console.log('onSearchData', dataFind)
        let body = {}
        let isItemAlready = false
        let isNewAsset = false
        if (dataFind) {
            isItemAlready = true
            body = {
                nameEn: dataFind.nameEn ? dataFind.nameEn : '',
                nameTh: dataFind.nameTh ? dataFind.nameTh : '',
                code: dataFind.code ? dataFind.code : '',
                descriptionTh: dataFind.descriptionTh ? dataFind.descriptionTh : '',
                descriptionEn: dataFind.descriptionEn ? dataFind.descriptionEn : '',
                assetTypeId: dataFind.assetTypeId ? dataFind.assetTypeId : '',
                unit: dataFind.unit ? dataFind.unit : ''
            }
        } else {
            isNewAsset = true
        }
        this.setState({ ...body, dataFind: dataFind, isItemAlready: isItemAlready, isNewAsset: isNewAsset })
    }

    render() {
        const { t, isView, title, backFn, assetTypeOptions, isUpdate } = this.props
        const {
            code,
            nameEn,
            nameTh,
            descriptionEn,
            descriptionTh,
            assetTypeId,
            price,
            itemQty,
            unit,
            refDocumentNo,
            serialNumber,
            isItemAlready,
            isNewAsset,
            documentOrderDate,
            pricePerItem,
            isRent,
            expireRentDate
        } = this.state
        console.log('this.state.', this.state)
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-black text-4xl">{title}</div>
                        <hr className="my-4" />
                        {/* <br></br> */}
                        <Form>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="code"
                                        onChange={this.onChange}
                                        value={code}
                                        placeholder={t('settings.code')}
                                        label={t('settings.code')}
                                        disabled={isView || isItemAlready || isUpdate}
                                        onKeyDown={this._handleKeyDown}
                                    ></Form.Field>
                                </div>
                                <div className="w-[49.5%] ">
                                    {!isUpdate && (
                                        <div class="relative h-28 w-32 ...">
                                            <div class="absolute inset-x-0 bottom-0 h-20 ...">
                                                {isItemAlready ? (
                                                    <FalseActionButton
                                                        backFn={this.clearSearchItem}
                                                        // valueCheckButton={}
                                                        text={t('common.clearSearch')}
                                                        closeIcon={true}
                                                    />
                                                ) : (
                                                    <TrueActionButton
                                                        submitData={this.searchItem}
                                                        valueCheckButton={!code || !(code.trim() !== '')}
                                                        text={t('common.search')}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    {isNewAsset && (
                                        <div class="relative h-28 w-32 ...">
                                            <div class="absolute inset-x-0  bottom-0 h-20 ">
                                                <p className="collectData">{t('common.noAssetCode')}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="nameEn"
                                        onChange={this.onChange}
                                        value={nameEn}
                                        placeholder={t('settings.nameEn')}
                                        label={t('settings.nameEn')}
                                        disabled={isView || isItemAlready}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="nameTh"
                                        onChange={this.onChange}
                                        value={nameTh}
                                        placeholder={t('settings.nameTh')}
                                        label={t('settings.nameTh')}
                                        disabled={isView || isItemAlready}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        // required={!isView}
                                        control={Input}
                                        name="descriptionEn"
                                        onChange={this.onChange}
                                        value={descriptionEn}
                                        placeholder={t('settings.descriptionEn')}
                                        label={t('settings.descriptionEn')}
                                        disabled={isView || isItemAlready}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        // required={!isView}
                                        control={Input}
                                        name="descriptionTh"
                                        onChange={this.onChange}
                                        value={descriptionTh}
                                        placeholder={t('settings.descriptionTh')}
                                        label={t('settings.descriptionTh')}
                                        disabled={isView || isItemAlready}
                                    ></Form.Field>
                                </div>
                            </div>

                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        options={assetTypeOptions}
                                        required={!isView}
                                        control={Select}
                                        name="assetTypeId"
                                        onChange={this.onChange}
                                        value={assetTypeId}
                                        placeholder={t('settings.assetTypeId')}
                                        label={t('settings.assetTypeId')}
                                        disabled={isView || isItemAlready}
                                    ></Form.Field>
                                </div>
                            </div>
                            {!isUpdate && (
                                <React.Fragment>
                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                required={!isView}
                                                control={Input}
                                                name="price"
                                                onChange={this.onChange}
                                                value={price}
                                                placeholder={t('settings.priceReceipt')}
                                                label={t('settings.priceReceipt')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                required={!isView}
                                                control={Input}
                                                name="itemQty"
                                                onChange={this.onChange}
                                                value={itemQty}
                                                placeholder={t('settings.itemQty')}
                                                label={t('settings.itemQty')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                required={!isView}
                                                control={Input}
                                                name="pricePerItem"
                                                onChange={this.onChange}
                                                value={pricePerItem}
                                                placeholder={t('settings.pricePerItem')}
                                                label={t('settings.pricePerItem')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                required={!isView}
                                                control={Input}
                                                name="unit"
                                                onChange={this.onChange}
                                                value={unit}
                                                placeholder={t('settings.unit')}
                                                label={t('settings.unit')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                required={!isView}
                                                control={Input}
                                                name="refDocumentNo"
                                                onChange={this.onChange}
                                                value={refDocumentNo}
                                                placeholder={t('settings.refDocumentNo')}
                                                label={t('settings.refDocumentNo')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                // required={!isView}
                                                control={Input}
                                                name="serialNumber"
                                                onChange={this.onChange}
                                                value={serialNumber}
                                                placeholder={t('settings.serialNumber')}
                                                label={t('settings.serialNumber')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                required={!isView}
                                                control={Input}
                                                type={'date'}
                                                name="documentOrderDate"
                                                onChange={this.onChange}
                                                value={documentOrderDate}
                                                placeholder={t('settings.documentOrderDate')}
                                                label={t('settings.documentOrderDate')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                // required={!isView}
                                                control={Checkbox}
                                                name="isRent"
                                                onChange={this.onChange}
                                                value={isRent}
                                                placeholder={t('settings.isRent')}
                                                label={t('settings.isRent')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                    {isRent && (
                                        <div className="flex justify-between py-3">
                                            <div className="w-[49.5%]">
                                                <Form.Field
                                                    // required={!isView}
                                                    control={Input}
                                                    type={'date'}
                                                    name="expireRentDate"
                                                    onChange={this.onChange}
                                                    value={expireRentDate}
                                                    placeholder={t('settings.expireRentDate')}
                                                    label={t('settings.expireRentDate')}
                                                    disabled={isView}
                                                ></Form.Field>
                                            </div>
                                        </div>
                                    )}
                                </React.Fragment>
                            )}
                        </Form>
                        <br></br>

                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={!nameTh || !(nameTh.trim() !== '') || !nameEn || !(nameEn.trim() !== '')
                                || !code || !(code.trim() !== '') || !nameEn || !(nameEn.trim() !== '')
                                || !assetTypeId || !(assetTypeId.trim() !== '') || !pricePerItem
                                || !price || !itemQty
                                || !unit || !(unit.trim() !== '') || !refDocumentNo || !(refDocumentNo.trim() !== '')}
                            backFn={backFn}
                        />
                        {/* <div className="flex justify-center">
                            {!isView && <TrueActionButton submitData={this.submitData} valueCheckButton={!nameTh || !(nameTh.trim() !== '')} />}
                            <FalseActionButton backFn={backFn} />

                            <Button className="btnGray baseBtn" onClick={backFn}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiArrowLeft} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn">{t('common.back')}</div>
                                <div className="wrapperContentBtn lastIconBtn">
                                    <Icon path={mdiChevronRight} size={1.5} />
                                </div>
                            </Button> 
                        </div>*/}
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

ViewFormAsset.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormAsset)
