/* eslint-disable array-callback-return */
import React from 'react'
import { translate } from 'react-switch-lang'
import { Form, TextArea, Table, Icon, Input } from 'semantic-ui-react'
import { checkArrayAlready, checkErrorInput } from '../../../../../constant'
import dayjs from 'dayjs'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
class ApproveParty extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            codeUser: '',
            agencyCode: '',
            dataAgency: '',
            dataType: '',
            types: [],
            projectDetail: '',
            dataQuantity: '',
            dataUnit: '',
            dataDetail: '',
            dataTotal: '',
            companyName: '',
            projectName: '',
            projectValue: '',
            objective: '',
            entertainDate: '',
            totalPrice: '',
            entertainResult: '',
            datas: [],
            itemAdd: [],
            dataFile: [],
            file: [],
            contacts: [{ contactName: '', contactJob: '', remark: '' }],
            isDefault: true,
            canEdit: true,
            validation: false,
            isConsent: false,
            approvalFlowUser: []
        }
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    onChangeConsent = () => {
        this.setState({ isConsent: !this.state.isConsent }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeRadio = (e, { value }) => {
        this.setState({ dataType: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeEditor = (value, name) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeItemData = (e, i) => {
        const { contacts } = this.state
        let receiveValue = contacts
        receiveValue[i][e.target.name] = e.target.value
        this.setState({ contacts: receiveValue }, () => {
            this.onReceiveDataButton()
        })
    }
    addRow = () => {
        const { contacts } = this.state
        let emptyObj = {
            contactName: '',
            contactJob: '',
            remark: ''
        }
        let setArray = contacts
        setArray.push(emptyObj)
        this.setState({ contacts: setArray }, () => {
            this.onReceiveDataButton()
        })
    }
    deleteRow = (i) => {
        const { contacts } = this.state
        let setArray = contacts
        setArray.splice(i, 1)
        this.setState({ contacts: setArray }, () => {
            this.onReceiveDataButton()
        })
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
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
        const { customerEntertainOption, documentByID, isCreate } = this.props

        let selectedType = ''
        if (checkArrayAlready(customerEntertainOption)) selectedType = customerEntertainOption[0].id
        this.setState(
            {
                isDefault: false,
                types: customerEntertainOption,
                canEdit: !isCreate ? documentByID.canEdit : true,

                dataType: !isCreate && documentByID && documentByID.document ? documentByID.document.entertainTypeId : selectedType,
                companyName: !isCreate && documentByID && documentByID.document ? documentByID.document.companyName : '',
                projectName: !isCreate && documentByID && documentByID.document ? documentByID.document.projectName : '',
                projectDetail: !isCreate && documentByID && documentByID.document ? documentByID.document.projectDetail : '',
                projectValue: !isCreate && documentByID && documentByID.document ? documentByID.document.projectValue : '',
                objective: !isCreate && documentByID && documentByID.document ? documentByID.document.objective : '',
                contacts:
                    !isCreate && documentByID && documentByID.document
                        ? documentByID.document.contacts
                        : [{ contactName: '', contactJob: '', remark: '' }],
                entertainDate:
                    !isCreate && documentByID && documentByID.document ? dayjs(documentByID.document.entertainDate).format('YYYY-MM-DD') : '',
                totalPrice: !isCreate && documentByID && documentByID.document ? documentByID.document.totalPrice : 0,
                entertainResult: !isCreate && documentByID && documentByID.document ? documentByID.document.entertainResult : '',
                isConsent: !isCreate && documentByID && documentByID.document ? documentByID.document.isConsent : false,
                isAllAcknowledge: !isCreate && documentByID && documentByID.document ? documentByID.document.isAllAcknowledge : false
            },
            () => {
                this.onReceiveDataButton()
            }
        )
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
            dataType,
            types,
            projectDetail,
            companyName,
            projectName,
            projectValue,
            objective,
            entertainDate,
            totalPrice,
            entertainResult,
            contacts,
            isDefault,
            validation,
            isConsent,
            canEdit
            // isAllAcknowledge
        } = this.state
        const { t, allUser, document, documentByID, isCreate, isThLanguage, canEditDocument } = this.props
        isDefault && this.setDefaultData()
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <Form>
                            <div>
                                <Form.Field>
                                    <label>{t('finance.documentsTypes')}</label>
                                    {checkArrayAlready(types) && (
                                        <React.Fragment>
                                            {types.map((type, i) => (
                                                <Form.Radio
                                                    label={isThLanguage ? type.nameTh : type.nameEn}
                                                    name="dataType"
                                                    value={type.id}
                                                    onChange={this.onChangeRadio}
                                                    checked={dataType === type.id}
                                                    key={i}
                                                    className="!mb-0"
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            ))}
                                        </React.Fragment>
                                    )}
                                </Form.Field>
                            </div>
                            <br></br>
                            <div>
                                <Form.Field
                                    control={Input}
                                    label={t('finance.company')}
                                    name="companyName"
                                    placeholder={t('finance.Pleaseenter')}
                                    value={companyName}
                                    onChange={this.onChange}
                                    error={validation && !checkErrorInput(companyName)}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </div>
                            <br></br>
                            <div>
                                <Form.Group grouped>            
                                    <TextEditor
                                        title={t('finance.projectName')}
                                        name="projectName"
                                        value={projectName}
                                        onChangeEditor={this.onChangeEditor}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                            </div>
                            <br></br>
                            <div>
                                <Form.Group grouped>
                                    <TextEditor
                                        title={t('finance.projectDetail')}
                                        name="projectDetail"
                                        value={projectDetail}
                                        onChangeEditor={this.onChangeEditor}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                            </div>
                            <br></br>
                            <div>
                                <Form.Field
                                    control={Input}
                                    label={t('finance.workValue')}
                                    type="number"
                                    name="projectValue"
                                    placeholder={t('finance.Pleaseenter')}
                                    value={projectValue}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                    onChange={this.onChange}
                                />
                            </div>
                            <br></br>
                            <div>
                                <Form.Field
                                    control={Input}
                                    label={t('finance.objectivesReception')}
                                    name="objective"
                                    placeholder={t('finance.Pleaseenter')}
                                    value={objective}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </div>
                            <br></br>
                            <label>{t('purchase.contact')}</label>
                            <div className="doc-card">
                                <Table>
                                    <Table.Header>
                                        <Table.Row>
                                            <Table.HeaderCell className="w-[30%]">{t('finance.nameSurname')}</Table.HeaderCell>
                                            <Table.HeaderCell className="w-[30%]"> {t('finance.position')}</Table.HeaderCell>
                                            <Table.HeaderCell className="w-[30%]"> {t('finance.note')}</Table.HeaderCell>
                                            <Table.HeaderCell className="w-[10%]"></Table.HeaderCell>
                                        </Table.Row>
                                    </Table.Header>
                                    {Array.isArray(contacts) &&
                                        contacts.length > 0 &&
                                        contacts.map((value, i) => {
                                            return (
                                                <React.Fragment>
                                                    <Table.Body>
                                                        <Table.Row>
                                                            <Table.Cell className="w-[22.5%]">
                                                                <Form.Field
                                                                    control={Input}
                                                                    name="contactName"
                                                                    value={value.contactName}
                                                                    onChange={(e) => this.onChangeItemData(e, i)}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    placeholder={t('finance.nameSurname')}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell className="w-[22.5%]">
                                                                <Form.Field
                                                                    control={Input}
                                                                    name="contactJob"
                                                                    value={value.contactJob}
                                                                    onChange={(e) => this.onChangeItemData(e, i)}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    placeholder={t('finance.position')}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell className="w-[22.5%]">
                                                                <Form.Field
                                                                    control={Input}
                                                                    name="remark"
                                                                    value={value.remark}
                                                                    onChange={(e) => this.onChangeItemData(e, i)}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    placeholder={t('finance.note')}
                                                                />
                                                            </Table.Cell>

                                                            <Table.Cell className="w-[10%]">
                                                                <Icon
                                                                    color="red"
                                                                    name="trash alternate"
                                                                    size="big"
                                                                    onClick={() => this.deleteRow(i)}
                                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                ></Icon>
                                                            </Table.Cell>
                                                        </Table.Row>
                                                    </Table.Body>
                                                </React.Fragment>
                                            )
                                        })}
                                </Table>
                            </div>
                            <div className="flex justify-end mx-[0.5%]">
                                <button className="baseBtn add" onClick={this.addRow} disabled={!canEdit || (!isCreate && canEditDocument)}>
                                    {t('all.add')}
                                </button>
                            </div>
                            <br></br>
                            <br></br>
                            <div className="flex justify-start">
                                <div className="lg:w-[20%] w-[40%]">
                                    <Form.Field
                                        control={Input}
                                        label={t('finance.ceremonyOn')}
                                        type="date"
                                        name="entertainDate"
                                        placeholder={t('finance.Pleaseenter')}
                                        value={entertainDate}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                    <Form.Field
                                        control={Input}
                                        label={t('finance.Amount(Baht)')}
                                        type="number"
                                        name="totalPrice"
                                        placeholder={t('finance.Pleaseenter')}
                                        value={totalPrice}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                            </div>
                            <br></br>
                            <div>
                                <Form.Field
                                    control={Input}
                                    label={t('finance.receptionResults')}
                                    name="entertainResult"
                                    placeholder={t('finance.Pleaseenter')}
                                    value={entertainResult}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </div>
                            <br></br>
                            {/* <div>
                                <div>
                                    <UploadFileFormByForm
                                        setData={this.onSetFile}
                                        onClickAddFile={this.onClickAddFile}
                                        dataTable={dataFile}
                                        delFile={this.delFile}
                                    />
                                </div>
                            </div>
                            <br></br> */}
                            <br></br>
                            <div>
                                <Form.Checkbox
                                    onChange={this.onChangeConsent}
                                    label={t('finance.acceptDocument')}
                                    value={isConsent}
                                    name="isConsent"
                                    checked={isConsent}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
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
export default translate(ApproveParty)
