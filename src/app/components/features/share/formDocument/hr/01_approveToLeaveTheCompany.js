/* eslint-disable array-callback-return */

import React from 'react'
import { translate, t } from 'react-switch-lang'
import { Input, Form, Select } from 'semantic-ui-react'
import moment from 'moment'
import { setDefaultUserDropdown, checkArrayAlready } from '../../../../../constant'
import { getAllCookies, getDelegateToMe } from '../../../../../../lib'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import CommentDocumentList from '../../components/commentDocumentList'
class ApproveToLeaveTheCompany extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            agencyCode: '',
            agency: '',
            reqUserId: '',
            back: true,
            noBack: false,
            sick: true,
            business: false,
            // other: false,
            annual: false,
            working: false,
            training: false,
            other: false,
            cause: 'อื่นๆ',
            causeOtherInput: '',
            dateRequest: moment().format('YYYY-MM-DD'),
            date: moment().format('YYYY-MM-DD'),
            timeStart: new Date(),
            timeEnd: new Date(),
            file: {},
            dataFile: [],
            isFile: false,
            setDefaultValue: true,
            userOptions: [],
            typeOptions: [],
            typeToLeave: '',
            conditionRadio: false,
            isComebackToOffice: true,
            approvalFlowUser: [],
            startReqLeaveDate: new Date(),
            endReqLeaveDate: new Date(),
            canEdit: true,
            tabHeader: [
                {
                    nameEN: 'Approval Flow',
                    nameTH: 'ขั้นตอนการอนุมัติ',
                    tab: 1
                },
                {
                    nameEN: 'Action Log',
                    nameTH: 'บันทึกการดำเนินการ',
                    tab: 2
                },
                {
                    nameEN: 'Comments',
                    nameTH: 'ความเห็นเพิ่มเติม',
                    tab: 3
                }
            ]
        }
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeDate = (date, name) => {
        this.setState({ [name]: date }, () => {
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
    setDefaultValue = () => {
        const { allUser, typeOptions, isCreate, documentByID } = this.props
        const { cause } = this.state
        const { user_id } = getAllCookies()

        const delegateIds = JSON.parse(getDelegateToMe())
        let userId = !isCreate && documentByID && documentByID.document.reqUserId ? documentByID.document.reqUserId : user_id
        let userOptionSelect = [user_id, ...delegateIds, userId]
        userOptionSelect = [...new Set(userOptionSelect)]
        const userOptions = allUser.filter((val) => userOptionSelect.includes(val.id))

        let leaveType = checkArrayAlready(typeOptions) && typeOptions[0].nameTh
        if (userOptions.length > 0) {
            const userTeam = userOptions.filter((val) => val.id === user_id)
            let obj = userTeam[0]
            this.setState({ agencyCode: obj.team.costCenterId, agency: obj.team.nameTh })
        } else {
            this.setState({ agencyCode: '', agency: '' })
        }
        let leaveTypeId = !isCreate && typeOptions.filter((ele) => ele.id === documentByID.document.leaveTypeId)
        this.setState(
            {
                userOptions: userOptions,
                setDefaultValue: false,
                reqUserId: !isCreate ? documentByID.document.reqUserId : user_id,
                typeOptions: typeOptions,
                typeToLeave: !isCreate
                    ? leaveTypeId && leaveTypeId.length > 0 && Array.isArray(leaveTypeId)
                        ? leaveTypeId[0].nameTh
                        : cause
                    : leaveType,
                conditionRadio: !isCreate ? documentByID.document.isAllAcknowledge : false,
                causeOtherInput: !isCreate ? documentByID.document.leaveTypeDescription : '',
                startReqLeaveDate: !isCreate ? documentByID.document.startReqLeaveDate : new Date(),
                endReqLeaveDate: !isCreate ? documentByID.document.endReqLeaveDate : new Date(),
                canEdit: !isCreate ? documentByID.canEdit : true
            },
            () => {
                this.onReceiveDataButton()
            }
        )
        // isCreate
    }
    componentDidUpdate(prevProps) {
        if (prevProps.documentByID.id !== this.props.documentByID.id) {
            this.setDefaultValue()
        }
    }
    render() {
        const { allUser, document, documentByID, isCreate, canEditDocument } = this.props
        const {
            agencyCode,
            agency,
            reqUserId,
            cause,
            setDefaultValue,
            userOptions,
            typeOptions,
            typeToLeave,
            causeOtherInput,
            isComebackToOffice,
            endReqLeaveDate,
            startReqLeaveDate,
            canEdit
        } = this.state
        if (setDefaultValue) this.setDefaultValue()
        return (
            <React.Fragment>
                <div className=" mainForm">
                    <div className="secondForm">
                        <Form>
                            <div className="doc-card">
                                <Form.Group>
                                    <Form.Field
                                        control={Select}
                                        width={8}
                                        label={t('purchase.request')}
                                        name="reqUserId"
                                        value={reqUserId}
                                        onChange={this.onChange}
                                        options={userOptions}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                                <Form.Group>
                                    <Form.Field
                                        control={Input}
                                        label={t('purchase.agencyCode')}
                                        width={8}
                                        placeholder={t('purchase.agencyCode')}
                                        disabled={true}
                                        name="agencyCode"
                                        value={agencyCode}
                                    />
                                    <Form.Field
                                        control={Input}
                                        label={t('purchase.agency')}
                                        width={8}
                                        placeholder={t('purchase.agency')}
                                        disabled={true}
                                        name="agency"
                                        value={agency}
                                    />
                                </Form.Group>
                            </div>

                            <div className="doc-card">
                                <h2>สาเหตุการขอออกนอกบริษัท</h2>
                                <div className="mt-8">
                                    {checkArrayAlready(typeOptions) &&
                                        typeOptions.map((val, i) => {
                                            return (
                                                <div key={i} className="mb-4">
                                                    <Form.Radio
                                                        label={val.nameTh}
                                                        name="typeToLeave"
                                                        value={val.nameTh}
                                                        checked={val.nameTh === typeToLeave}
                                                        onChange={this.onChange}
                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                    />
                                                </div>
                                            )
                                        })}
                                    <Form.Radio
                                        label={cause}
                                        name="typeToLeave"
                                        value={cause}
                                        checked={cause === typeToLeave}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                    {cause === typeToLeave ? (
                                        <Form.Field
                                            control={Input}
                                            width={4}
                                            onChange={this.onChange}
                                            name="causeOtherInput"
                                            value={causeOtherInput}
                                            placeholder="ระบุเหตุผลที่นี่..."
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    ) : (
                                        ''
                                    )}
                                </div>
                                <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                <Form.Group inline className="!mt-4 ">
                                    <Form.Radio
                                        label="กลับเข้าบริษัท"
                                        name="isComebackToOffice"
                                        value={true}
                                        checked={isComebackToOffice === true}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                    <Form.Radio
                                        label="ไม่กลับเข้าบริษัท"
                                        name="isComebackToOffice"
                                        value={false}
                                        checked={isComebackToOffice === false}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                                <Form.Group inline className="!mt-4  !flex">
                                    <div className="mr-6">
                                        <lebel>{t('hr.timeStart')}</lebel>
                                        <DatePicker
                                            showIcon
                                            selected={startReqLeaveDate ? new Date(startReqLeaveDate) : new Date()}
                                            onChange={(date) => this.onChangeDate(date, 'startReqLeaveDate')}
                                            timeInputLabel="Time:"
                                            dateFormat="dd-MM-yyyy HH:mm "
                                            showTimeInput
                                            withPortal
                                            name="startReqLeaveDate"
                                            placeholder="Date time start"
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    </div>
                                    <div>
                                        <lebel>{t('hr.timeEnd')}</lebel>
                                        <DatePicker
                                            showIcon
                                            selected={endReqLeaveDate ? new Date(endReqLeaveDate) : new Date()}
                                            onChange={(date) => this.onChangeDate(date, 'endReqLeaveDate')}
                                            timeInputLabel="Time:"
                                            dateFormat="dd-MM-yyyy HH:mm "
                                            showTimeInput
                                            withPortal
                                            name="endReqLeaveDate"
                                            placeholder="Date time end"
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    </div>
                                </Form.Group>
                                <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                {/* <Form.Group grouped className="!mt-4 ">
                                    <div>
                                        <label>{t('core.conditionsForRecipients')}</label>
                                        <Form.Radio
                                            label={t('core.allAprove')}
                                            name="conditionRadio"
                                            checked={conditionRadio === true}
                                            value={true}
                                            onChange={this.onChange}
                                            disabled={!canEdit}
                                            // disabled={!canEdit}
                                        />
                                        <Form.Radio
                                            label={t('core.oneApprove')}
                                            name="conditionRadio"
                                            value={false}
                                            checked={conditionRadio === false}
                                            onChange={this.onChange}
                                            disabled={!canEdit}
                                        />
                                    </div>
                                </Form.Group> */}
                            </div>
                            {/* <div className="px-6">
                                <UploadFileFormByForm
                                    setData={this.onSetFile}
                                    onClickAddFile={this.onClickAddFile}
                                    dataTable={dataFile}
                                    delFile={this.delFile}
                                />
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
                                disabled={!canEdit || (!isCreate && canEditDocument)}
                            />
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
ApproveToLeaveTheCompany.defaultProps = {}
export default translate(ApproveToLeaveTheCompany)
