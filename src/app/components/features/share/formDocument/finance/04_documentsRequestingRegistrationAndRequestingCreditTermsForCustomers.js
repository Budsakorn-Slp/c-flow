/* eslint-disable array-callback-return */
import React from 'react'
import { translate } from 'react-switch-lang'
import { Form, Select, Input, TextArea } from 'semantic-ui-react'
import dayjs from 'dayjs'
import { checkArrayAlready, checkEqualRequestState } from '../../../../../constant'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import CommentDocumentList from '../../components/commentDocumentList'
import { getLanguage } from 'react-switch-lang'
// import UploadFileFormByForm from '../../uploadFileFormByForm'
class DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            customerStatus: [
                { name: 'ลูกค้าใหม่', id: 'ลูกค้าใหม่', text: 'ลูกค้าใหม่', isCheck: true },
                { name: 'ลูกค้าเดิม', id: 'ลูกค้าเดิม', text: 'ลูกค้าเดิม', isCheck: false }
            ],
            PartyType: [
                { name: 'Organization', id: 'Organization', text: 'Organization', isPerson: false },
                { name: 'Person', id: 'Person', text: 'Person', isPerson: true }
            ],
            PayType: [
                { name: 'ขายเงินสด', id: 'ขายเงินสด', text: 'ขายเงินสด', isPayWithCash: true },
                { name: 'ขายเครดิต', id: 'ขายเครดิต', text: 'ขายเครดิต', isPayWithCash: false }
            ],
            mandatoryRadio: [
                { name: 'yes', id: 'yes', text: 'yes', isMandatory: true },
                { name: 'no', id: 'no', text: 'no', isMandatory: false }
            ],
            reqDate: '',
            codeUser: '',
            agencyCode: '',
            dataAgency: '',
            customerName: '',
            customerTax: '',
            customerAddress: '',
            customerInvoiceCondition: '',
            dataTable01: [{ Header: 'ลำดับกลุ่มการขออนุมัติ', Body: ' G-STD-0008' }],
            dataTable02: [{ Header: 'หน่วยงาน', Body: ' ผู้จัดการฝ่าย' }],
            dataCustomerStatus: false,
            dataPartyType: false,
            dataPayType: false,
            isPerson: false,
            isMandatory: false,
            customerCode: '',
            dataFirstName: '',
            dataLastName: '',
            isFile: false,
            dataFile: [],
            file: {},
            datas: [],
            customerGroupId: '',
            currencyId: '',
            paymentTermId: '',
            deliveryTermId: '',
            countryId: '',
            invoiceLocationName: '',
            invoiceLocationContactName: '',
            invoiceLocationContactPhoneNumber: '',
            receiveLocationName: '',
            receiveLocationContactName: '',
            receiveLocationContactPhoneNumber: '',
            reqObjective: '',
            dataCreditLine: 0,
            dataCreditPeriod: 0,
            receiveCheckCondition: '',
            invoiceCondition: '',
            deliveryModeId: '',
            isNewCustomer: true,
            isDefault: true,
            isPayWithCash: true,
            countryOptions: [],
            currencyOptions: [],
            customerGroupOptions: [],
            deliveryModeOptions: [],
            deliveryTermOptions: [],
            canEdit: true,
            isAllAcknowledge: false,
            isEnglish: false
        }
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }

    onChangeRadio = (e, { name, value }) => {
        this.setState({ [name]: !value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeRadioMandatory = (e, { name, value }) => {
        let val = value === 'yes'
        this.setState({ [name]: val }, () => {
            this.onReceiveDataButton()
        })
    }

    insertDataToOptions = (datas) => {
        datas.map((val) => {
            val.key = val.id
            val.value = val.id
            val.text = val.nameTh
            return val
        })
        return datas
    }
    insertDataToOptionsPayTerm = (datas) => {
        let isEng = getLanguage() === 'en'
        datas.map((val) => {
            val.key = val.id
            val.value = val.id
            val.text = isEng ? val.nameEn : val.nameTh
            return val
        })
        let updateDatas = datas.filter((val) => val.code.startsWith('AR-'))
        return updateDatas
    }
    insertDataToOptionsCur = (datas) => {
        let isEng = getLanguage() === 'en'
        datas.map((val) => {
            val.key = val.id
            val.value = val.id
            val.text = isEng ? val.descriptionEn : val.descriptionTh
            return val
        })
        let updateDatas = datas.filter((val) => val.code.endsWith('B'))
        return updateDatas
    }
    onSendComment = (messageInput) => {
        this.props.onSendComment(messageInput)
    }
    onClickCancelDocument = () => {
        this.props.onClickCancelDocument()
    }
    onClickApproveDocument = () => {
        this.props.onClickApproveDocument()
    }
    onClickOpenDialogMessage = (type) => {
        this.props.onClickOpenDialogMessage(type)
    }
    onClickSubmitDocument = () => {
        this.props.onClickSubmitDocument()
    }
    onClickBackPage = () => {
        this.props.onClickBackPage()
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    setDefaultData = () => {
        let _props = this.props

        let countryOptions = checkArrayAlready(_props.country) ? this.insertDataToOptions(_props.country) : []
        let currencyOptions = checkArrayAlready(_props.currency) ? this.insertDataToOptionsCur(_props.currency) : []
        let paymentTermOptions = checkArrayAlready(_props.paymentTerm) ? this.insertDataToOptionsPayTerm(_props.paymentTerm) : []
        let customerGroupOptions = checkArrayAlready(_props.customerGroup) ? this.insertDataToOptions(_props.customerGroup) : []
        let deliveryModeOptions = checkArrayAlready(_props.deliveryMode) ? this.insertDataToOptions(_props.deliveryMode) : []
        let deliveryTermOptions = checkArrayAlready(_props.deliveryTerm) ? this.insertDataToOptions(_props.deliveryTerm) : []
        let checkValueIsValue = _props.documentByID && _props.documentByID.document
        let isCreate = _props.isCreate
        this.setState(
            {
                isDefault: false,
                countryOptions: countryOptions,
                currencyOptions: currencyOptions,
                customerGroupOptions: customerGroupOptions,
                deliveryModeOptions: deliveryModeOptions,
                deliveryTermOptions: deliveryTermOptions,
                paymentTermOptions: paymentTermOptions,
                isNewCustomer: !isCreate && checkValueIsValue ? _props.documentByID.document.isNewCustomer : true,
                isPerson: !isCreate && checkValueIsValue ? _props.documentByID.document.isPerson : false,
                reqDate: !isCreate && checkValueIsValue ? dayjs(_props.documentByID.document.reqDate).format('YYYY-MM-DD') : '',
                customerCode: !isCreate && checkValueIsValue ? _props.documentByID.document.customerCode : '',
                customerName: !isCreate && checkValueIsValue ? _props.documentByID.document.customerName : '',
                customerTax: !isCreate && checkValueIsValue ? _props.documentByID.document.customerTax : '',
                customerAddress: !isCreate && checkValueIsValue ? _props.documentByID.document.customerAddress : '',
                customerInvoiceCondition: !isCreate && checkValueIsValue ? _props.documentByID.document.customerInvoiceCondition : '',
                invoiceLocationName: !isCreate && checkValueIsValue ? _props.documentByID.document.invoiceLocation.locationName : '',
                invoiceLocationContactName: !isCreate && checkValueIsValue ? _props.documentByID.document.invoiceLocation.contactName : '',
                invoiceLocationContactPhoneNumber: !isCreate && checkValueIsValue ? _props.documentByID.document.invoiceLocation.contactNumber : '',
                receiveLocationName: !isCreate && checkValueIsValue ? _props.documentByID.document.receiveCheckLocation.locationName : '',
                receiveLocationContactName: !isCreate && checkValueIsValue ? _props.documentByID.document.receiveCheckLocation.contactName : '',
                receiveLocationContactPhoneNumber:
                    !isCreate && checkValueIsValue ? _props.documentByID.document.receiveCheckLocation.contactNumber : '',
                receiveCheckCondition: !isCreate && checkValueIsValue ? _props.documentByID.document.receiveCheckCondition : '',
                invoiceCondition: !isCreate && checkValueIsValue ? _props.documentByID.document.invoiceCondition : '',
                customerGroupId: !isCreate && checkValueIsValue ? _props.documentByID.document.customerGroupId : '',
                currencyId: !isCreate && checkValueIsValue ? _props.documentByID.document.currencyId : '',
                countryId: !isCreate && checkValueIsValue ? _props.documentByID.document.countryId : '',
                paymentTermId: !isCreate && checkValueIsValue ? _props.documentByID.document.paymentTermId : '',
                deliveryTermId: !isCreate && checkValueIsValue ? _props.documentByID.document.deliveryTermId : '',
                deliveryModeId: !isCreate && checkValueIsValue ? _props.documentByID.document.deliveryModeId : '',
                isPayWithCash: !isCreate && checkValueIsValue ? _props.documentByID.document.isPayWithCash : true,
                reqObjective: !isCreate && checkValueIsValue ? _props.documentByID.document.reqObjective : '',
                isAllAcknowledge: !isCreate && checkValueIsValue ? _props.documentByID.document.isAllAcknowledge : false,

                dataCreditLine:
                    !isCreate && checkValueIsValue
                        ? _props.documentByID.document.creditData
                            ? _props.documentByID.document.creditData.creditLimit
                            : 0
                        : 0,
                dataCreditPeriod:
                    !isCreate && checkValueIsValue
                        ? _props.documentByID.document.creditData
                            ? _props.documentByID.document.creditData.creditDate
                            : 0
                        : 0,
                isMandatory:
                    !isCreate && checkValueIsValue
                        ? _props.documentByID.document.creditData
                            ? _props.documentByID.document.creditData.isMandatory
                            : false
                        : false,
                canEdit: !isCreate && checkValueIsValue ? _props.documentByID.canEdit : true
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
    render() {
        const {
            reqDate,
            customerStatus,
            PartyType,
            customerName,
            customerTax,
            customerAddress,
            customerInvoiceCondition,
            PayType,
            isNewCustomer,
            customerCode,
            isPerson,
            isMandatory,
            mandatoryRadio,
            customerGroupId,
            currencyId,
            paymentTermId,
            deliveryTermId,
            countryId,
            invoiceLocationName,
            invoiceLocationContactName,
            invoiceLocationContactPhoneNumber,
            receiveLocationName,
            receiveLocationContactName,
            receiveLocationContactPhoneNumber,
            reqObjective,
            dataCreditLine,
            dataCreditPeriod,
            receiveCheckCondition,
            invoiceCondition,
            deliveryModeId,
            isPayWithCash,
            isDefault,
            countryOptions,
            currencyOptions,
            customerGroupOptions,
            deliveryModeOptions,
            deliveryTermOptions,
            paymentTermOptions,
            // isAllAcknowledge,
            canEdit
        } = this.state
        const {
            t,
            isCreate,
            documentByID,
            customerGroup,
            paymentTerm,
            currency,
            country,
            deliveryTerm,
            deliveryMode,
            allUser,
            document,
            canEditDocument
        } = this.props
        if (
            checkEqualRequestState(customerGroup) ||
            checkEqualRequestState(paymentTerm) ||
            checkEqualRequestState(currency) ||
            checkEqualRequestState(country) ||
            checkEqualRequestState(deliveryMode) ||
            checkEqualRequestState(deliveryTerm)
        ) {
            return (
                <React.Fragment>
                    <p className="text-center">{t('share.noData')}</p>
                </React.Fragment>
            )
        } else {
            isDefault && this.setDefaultData()
            return (
                <React.Fragment>
                    <div className="mainForm">
                        <div className="secondForm">
                            <Form>
                                <div className="lg:w-[20%] w-[40%]">
                                    <Form.Field
                                        required
                                        control={Input}
                                        label={t('finance.startDate')}
                                        type="date"
                                        name="reqDate"
                                        value={reqDate}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <br></br>
                                <div>
                                    <div>
                                        <label className="text-black">
                                            <label className="afterTextRequire">{t('finance.customerStatus')}</label>
                                        </label>
                                        <Form.Group>
                                            {/* <Form.Field> */}
                                            {customerStatus && Array.isArray(customerStatus) ? (
                                                <React.Fragment>
                                                    {customerStatus.map((c, i) => (
                                                        <Form.Radio
                                                            label={c.text}
                                                            name="isNewCustomer"
                                                            value={isNewCustomer}
                                                            onChange={this.onChangeRadio}
                                                            checked={c.isCheck === isNewCustomer}
                                                            key={i}
                                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                                        />
                                                    ))}
                                                </React.Fragment>
                                            ) : (
                                                <React.Fragment></React.Fragment>
                                            )}
                                            {/* </Form.Field> */}
                                        </Form.Group>
                                    </div>
                                </div>
                                <br></br>
                                <div>
                                    <div>
                                        {!isNewCustomer ? (
                                            <div className="lg:w-[20%] w-[40%]">
                                                <Form.Field
                                                    control={Input}
                                                    label={t('finance.customerCode')}
                                                    name="customerCode"
                                                    placeholder={t('finance.Pleaseenter')}
                                                    value={customerCode}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                        ) : (
                                            <React.Fragment>
                                                <label className="text-black">PartyType</label>
                                                <Form.Group>
                                                    {/* <Form.Field> */}
                                                    {PartyType && Array.isArray(PartyType) ? (
                                                        <React.Fragment>
                                                            {PartyType.map((c, i) => (
                                                                <Form.Radio
                                                                    label={c.text}
                                                                    name="isPerson"
                                                                    value={isPerson}
                                                                    onChange={this.onChangeRadio}
                                                                    checked={isPerson === c.isPerson}
                                                                    key={i}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                />
                                                            ))}
                                                        </React.Fragment>
                                                    ) : (
                                                        <React.Fragment></React.Fragment>
                                                    )}
                                                    {/* </Form.Field> */}
                                                </Form.Group>
                                            </React.Fragment>
                                        )}
                                    </div>
                                </div>
                                <br></br>
                                <div>
                                    <React.Fragment>
                                        <div className="flex flex-wrap">
                                            <div className="lg:w-[20%] w-[40%] ">
                                                <Form.Field
                                                    required
                                                    control={Input}
                                                    label={!isPerson ? t('finance.company') : t('finance.contactFullName')}
                                                    name="customerName"
                                                    placeholder={t('finance.Pleaseenter')}
                                                    value={customerName}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                            <div className="lg:w-[20%] w-[40%] ml-2">
                                                <Form.Field
                                                    required
                                                    control={Input}
                                                    label={t('finance.taxpayerIdentificationNumber')}
                                                    name="customerTax"
                                                    placeholder={t('finance.Pleaseenter')}
                                                    value={customerTax}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                        </div>
                                    </React.Fragment>
                                </div>
                                <br></br>
                                <div>
                                    <div className="flex flex-wrap">
                                        <div className="w-full lg:w-[32.66666666666667%]">
                                            <Form.Field
                                                required
                                                control={Select}
                                                label={t('finance.customerGroup')}
                                                name="customerGroupId"
                                                options={customerGroupOptions}
                                                placeholder="รหัสผู้ขอ"
                                                value={customerGroupId}
                                                onChange={this.onChange}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        </div>
                                        <div className="w-full lg:w-[32.66666666666667%] lg:mx-[1%]">
                                            <Form.Field
                                                required
                                                control={Select}
                                                label={t('menu.currency')}
                                                name="currencyId"
                                                options={currencyOptions}
                                                placeholder={t('finance.Pleaseenter')}
                                                value={currencyId}
                                                onChange={this.onChange}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        </div>
                                        <div className="w-full lg:w-[32.66666666666667%]">
                                            <Form.Field
                                                required
                                                control={Select}
                                                label={t('finance.paymentTerm')}
                                                name="paymentTermId"
                                                options={paymentTermOptions}
                                                placeholder={t('finance.Pleaseenter')}
                                                value={paymentTermId}
                                                onChange={this.onChange}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        </div>
                                    </div>
                                    <br></br>
                                    <div className="flex flex-wrap">
                                        <div className="w-full lg:w-[32.66666666666667%]">
                                            <Form.Field
                                                required
                                                control={Select}
                                                label={t('finance.deliveryTerm')}
                                                name="deliveryTermId"
                                                options={deliveryTermOptions}
                                                placeholder={t('finance.Pleaseenter')}
                                                value={deliveryTermId}
                                                onChange={this.onChange}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        </div>
                                        <div className="w-full lg:w-[32.66666666666667%] lg:mx-[1%]">
                                            <Form.Field
                                                required
                                                control={Select}
                                                label={t('finance.deliveryMode')}
                                                name="deliveryModeId"
                                                options={deliveryModeOptions}
                                                placeholder={t('finance.Pleaseenter')}
                                                value={deliveryModeId}
                                                onChange={this.onChange}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        </div>
                                        <div className="w-full lg:w-[32.66666666666667%]">
                                            <Form.Field
                                                required
                                                control={Select}
                                                label={t('finance.country')}
                                                name="countryId"
                                                options={countryOptions}
                                                placeholder={t('finance.Pleaseenter')}
                                                value={countryId}
                                                onChange={this.onChange}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <br></br>
                                <div>
                                    <Form.Field
                                        required
                                        label={t('finance.customerAddress')}
                                        control={TextArea}
                                        name="customerAddress"
                                        placeholder={t('finance.details')}
                                        value={customerAddress}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <br></br>
                                <div>
                                    <Form.Field
                                        label={t('finance.condition')}
                                        control={TextArea}
                                        name="customerInvoiceCondition"
                                        placeholder={t('finance.condition')}
                                        value={customerInvoiceCondition}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <br></br>
                                <div>
                                    <div className="doc-card">
                                        <div className="flex flex-wrap">
                                            <div className="w-full lg:w-[32.66666666666667%]">
                                                <Form.Field
                                                    control={Input}
                                                    label={t('finance.billingPlace')}
                                                    name="invoiceLocationName"
                                                    placeholder={t('finance.billingPlace')}
                                                    value={invoiceLocationName}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                            <div className="w-full lg:w-[32.66666666666667%] lg:mx-[1%]">
                                                <Form.Field
                                                    control={Input}
                                                    label={t('finance.contactName')}
                                                    name="invoiceLocationContactName"
                                                    placeholder={t('finance.contactName')}
                                                    value={invoiceLocationContactName}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                            <div className="w-full lg:w-[32.66666666666667%]">
                                                <Form.Field
                                                    control={Input}
                                                    label={t('finance.telephoneNumber')}
                                                    name="invoiceLocationContactPhoneNumber"
                                                    placeholder={t('finance.telephoneNumber')}
                                                    value={invoiceLocationContactPhoneNumber}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="doc-card">
                                        <div className="flex flex-wrap">
                                            <div className="w-full lg:w-[32.66666666666667%]">
                                                <Form.Field
                                                    control={Input}
                                                    label={t('finance.PlacReceiveChecks')}
                                                    name="receiveLocationName"
                                                    placeholder={t('finance.PlacReceiveChecks')}
                                                    value={receiveLocationName}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                            <div className="w-full lg:w-[32.66666666666667%] lg:mx-[1%]">
                                                <Form.Field
                                                    required
                                                    control={Input}
                                                    label={t('finance.contactName')}
                                                    name="receiveLocationContactName"
                                                    placeholder={t('finance.contactName')}
                                                    value={receiveLocationContactName}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                            <div className="w-full lg:w-[32.66666666666667%]">
                                                <Form.Field
                                                    control={Input}
                                                    label={t('finance.telephoneNumber')}
                                                    name="receiveLocationContactPhoneNumber"
                                                    placeholder={t('finance.telephoneNumber')}
                                                    value={receiveLocationContactPhoneNumber}
                                                    onChange={this.onChange}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <br></br>
                                <div>
                                    <Form.Field
                                        label={t('finance.BillingDocuments')}
                                        control={TextArea}
                                        name="invoiceCondition"
                                        placeholder={t('finance.BillingDocuments')}
                                        value={invoiceCondition}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <br></br>
                                <div>
                                    <Form.Field
                                        label={t('finance.CheckReceiptDocument')}
                                        control={TextArea}
                                        name="receiveCheckCondition"
                                        placeholder={t('finance.CheckReceiptDocument')}
                                        value={receiveCheckCondition}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <br></br>
                                <div>
                                    <div>
                                        <label className="text-black">{t('finance.payType')}</label>
                                        <Form.Group>
                                            {/* <Form.Field> */}
                                            {PayType && Array.isArray(PayType) ? (
                                                <React.Fragment>
                                                    {PayType.map((c, i) => (
                                                        <Form.Radio
                                                            label={c.text}
                                                            name="isPayWithCash"
                                                            value={isPayWithCash}
                                                            onChange={this.onChangeRadio}
                                                            checked={isPayWithCash === c.isPayWithCash}
                                                            key={i}
                                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                                        />
                                                    ))}
                                                </React.Fragment>
                                            ) : (
                                                <React.Fragment></React.Fragment>
                                            )}
                                            {/* </Form.Field> */}
                                        </Form.Group>
                                    </div>
                                </div>
                                <br></br>
                                <div>
                                    {!isPayWithCash ? (
                                        <React.Fragment>
                                            <div className="flex flex-wrap">
                                                <div className="lg:w-[20%] w-[40%]">
                                                    <Form.Field
                                                        control={Input}
                                                        label={t('finance.creditLine')}
                                                        name="dataCreditLine"
                                                        placeholder="บาท"
                                                        value={dataCreditLine}
                                                        onChange={this.onChange}
                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                    />
                                                </div>
                                                <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                                    <Form.Field
                                                        control={Input}
                                                        label={t('finance.creditPeriod')}
                                                        name="dataCreditPeriod"
                                                        placeholder="วัน"
                                                        value={dataCreditPeriod}
                                                        onChange={this.onChange}
                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                    />
                                                </div>
                                                <br></br>
                                                <div>
                                                    <label className="text-black">{t('finance.mandatory')}</label>
                                                    <Form.Group>
                                                        {/* <Form.Field> */}
                                                        {mandatoryRadio && Array.isArray(mandatoryRadio) ? (
                                                            <React.Fragment>
                                                                {mandatoryRadio.map((c, i) => (
                                                                    <Form.Radio
                                                                        label={c.text}
                                                                        name="isMandatory"
                                                                        value={c.id}
                                                                        onChange={this.onChangeRadioMandatory}
                                                                        checked={isMandatory === c.isMandatory}
                                                                        key={i}
                                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    />
                                                                ))}
                                                            </React.Fragment>
                                                        ) : (
                                                            <React.Fragment></React.Fragment>
                                                        )}
                                                        {/* </Form.Field> */}
                                                    </Form.Group>
                                                </div>
                                            </div>
                                        </React.Fragment>
                                    ) : (
                                        ''
                                    )}
                                </div>
                                <br></br>
                                <div>
                                    <Form.Field
                                        label={t('finance.ApprovalReason')}
                                        control={TextArea}
                                        name="reqObjective"
                                        placeholder={t('finance.details')}
                                        value={reqObjective}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                {/* <div>{isFile ? <TableShare datas={dataFile} delFile={this.delFile} /> : ''}</div> */}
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
                            </Form>
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}
export default translate(DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers)
