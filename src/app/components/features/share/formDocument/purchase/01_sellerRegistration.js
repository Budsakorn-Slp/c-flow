/* eslint-disable array-callback-return */

import React from 'react'
import { translate, t } from 'react-switch-lang'
import { Input, Form } from 'semantic-ui-react'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import { checkArrayAlready } from '../../../../../constant'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
class SellerRegistration extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isPerson: true,
            money: 'Cash',
            personType: [
                { text: 'บุคคลธรรมดา', value: true, name: 'บุคคลธรรมดา' },
                { text: 'นิติบุคคล', value: false, name: 'นิติบุคคล' }
            ],
            moneys: [
                { text: 'Cash', value: 'Cash', name: 'Cash' },
                { text: 'Credit', value: 'Credit', name: 'Credit' }
            ],
            agencyCode: '',
            agency: '',
            fullnameTh: '',
            fullnameEn: '',
            contactName: '',
            email: '',
            tax: '',
            descriptions: '',
            request: '',
            personDoc: [],
            doc: '',
            isFile: false,
            fileData: {},
            file: [],
            dataFile: [],
            isDefault: true,
            selectedDocument: [],
            selectFlagDefault: [],
            isAllAcknowledge: false,
            approvalFlowUser: [],
            canEdit: true,
            setFullData: {}
        }
    }
    onChangePersonDocument = (e, id, index) => {
        const { selectedDocument } = this.state
        let onChecked = selectedDocument
        if (onChecked.includes(id)) {
            onChecked[index] = false
        } else {
            onChecked[index] = id
        }
        this.setState({ selectedDocument: onChecked }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangePeople = (e, { name, value }) => {
        this.setState({ [name]: value })
        if (value !== this.state.isPerson)
            this.setState({ selectedDocument: [] }, () => {
                this.onReceiveDataButton()
            })
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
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
        this.setState({ setFullData: {} })
        const { purchasePersonOption, documentByID, isCreate } = this.props

        let selecedUserDoc = []
        documentByID &&
            documentByID.document &&
            checkArrayAlready(documentByID.document.personOptions) &&
            documentByID.document.personOptions.map((val, i) => {
                selecedUserDoc.push(val.id)
            })
        let array = purchasePersonOption
        let flagArr = []
        let selectedDocument = []
        Array.isArray(array) &&
            array &&
            array.length > 0 &&
            array.map((item, i) => {
                item.text = item.nameTh
                item.value = item.id
                item.isSelected = false
                flagArr.push(false)
                if (selecedUserDoc.includes(item.id)) selectedDocument[i] = item.id
            })

        this.setState(
            {
                isDefault: false,
                personDoc: array,
                selectFlagDefault: flagArr,
                canEdit: !isCreate ? documentByID.canEdit : true,
                fullnameTh: !isCreate && documentByID && documentByID.document ? documentByID.document.fullnameTh : '',
                fullnameEn: !isCreate && documentByID && documentByID.document ? documentByID.document.fullnameEn : '',
                email: !isCreate && documentByID && documentByID.document ? documentByID.document.email : '',
                tax: !isCreate && documentByID && documentByID.document ? documentByID.document.taxId : '',
                descriptions: !isCreate && documentByID && documentByID.document ? documentByID.document.description : '',
                isCashPayment:
                    !isCreate && documentByID && documentByID.document ? (documentByID.document.isCashPayment ? 'Cash' : 'Credit') : 'Cash',
                isPerson: !isCreate && documentByID && documentByID.document ? documentByID.document.isPerson : true,
                isAllAcknowledge: !isCreate && documentByID && documentByID.document ? documentByID.document.isAllAcknowledge : false,
                approvalFlow: !isCreate && documentByID && documentByID.approveFlow ? documentByID.approveFlow : [],
                contactName: !isCreate && documentByID && documentByID.document ? documentByID.document.contactName : '',
                selectedDocument: !isCreate ? selectedDocument : [],
                setFullData: !isCreate && documentByID ? documentByID : {}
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
    onChangeEditor = (value) => {
        this.setState({ descriptions: value }, () => {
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
            personDoc,
            isPerson,
            personType,
            money,
            moneys,
            fullnameTh,
            fullnameEn,
            contactName,
            email,
            tax,
            descriptions,
            isDefault,
            selectedDocument,
            canEdit
        } = this.state
        const { allUser, document, documentByID, isCreate, canEditDocument } = this.props
        isDefault && this.setDefaultData()
        return (
            <React.Fragment>
                <div className=" mainForm">
                    <div className="secondForm">
                        <Form>
                            <h1>ส่วนงานจัดซื้อ</h1>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.nameTh')}
                                    width={8}
                                    placeholder={t('purchase.nameTh')}
                                    name="fullnameTh"
                                    value={fullnameTh}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.nameEN')}
                                    name="fullnameEn"
                                    value={fullnameEn}
                                    width={8}
                                    placeholder={t('purchase.nameEN')}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <Form.Group className="!mt-5">
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.contact')}
                                    width={4}
                                    name="contactName"
                                    value={contactName}
                                    placeholder={t('purchase.contact')}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.email')}
                                    width={4}
                                    name="email"
                                    value={email}
                                    placeholder={t('purchase.email')}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                                <Form.Field
                                    control={Input}
                                    label={t('purchase.tax')}
                                    width={8}
                                    placeholder={t('purchase.tax')}
                                    name="tax"
                                    value={tax}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>

                            <Form.Group grouped>
                                    <label className="afterTextRequire">{t('กลุ่มสินค้าที่ขาย (อ้าง Vendor หรือ Material Group)')}</label>
                                <TextEditor
                                    name="descriptions"
                                    value={descriptions}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <h1 className="mt-10">ข้อมูลผู้ขาย</h1>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            <Form.Group inline className="!mt-6  !text-black">
                                {moneys.map((m, i) => {
                                    return (
                                        <Form.Radio
                                            radio
                                            label={m.text}
                                            name="money"
                                            onChange={this.onChange}
                                            value={m.value}
                                            checked={m.value === money}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    )
                                })}
                            </Form.Group>
                            <div className="mt-10">
                                <Form.Group inline className=" !text-black">
                                    {personType.map((b, i) => {
                                        return (
                                            <Form.Radio
                                                radio
                                                label={b.text}
                                                name="isPerson"
                                                onChange={this.onChangePeople}
                                                value={b.value}
                                                checked={b.value === isPerson}
                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                            />
                                        )
                                    })}
                                </Form.Group>
                                <div className="mt-5 mb-5">
                                    <div>
                                        <label className="afterTextRequire">{t('เอกสาร')}</label>
                                    </div>
                                    {Array.isArray(personDoc) &&
                                        personDoc.length > 0 &&
                                        personDoc &&
                                        personDoc.map((m, i) => {
                                            if (m.isPerson === isPerson) {
                                                return (
                                                    <Form.Checkbox
                                                        label={m.text}
                                                        onChange={(e) => this.onChangePersonDocument(e, m.id, i)}
                                                        value={m.value}
                                                        checked={selectedDocument[i] === m.id}
                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                    />
                                                )
                                            }
                                        })}
                                </div>
                            </div>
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
                            {/* <Form.Group grouped className="!mt-4">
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
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
SellerRegistration.defaultProps = {
    fullnameTh: ''
}
export default translate(SellerRegistration)
