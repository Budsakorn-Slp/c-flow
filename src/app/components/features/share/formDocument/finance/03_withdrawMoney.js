/* eslint-disable array-callback-return */
/* eslint-disable radix */
import React from 'react'
import { t, translate, getLanguage } from 'react-switch-lang'
import { Form, Select, Input, Table } from 'semantic-ui-react'
import { setDefaultUserDropdown, checkArrayAlready } from '../../../../../constant'
import { getAllCookies,getDelegateToMe } from '../../../../../../lib'
import Icon from '@mdi/react'
import { mdiTrashCanOutline } from '@mdi/js'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
class WithdrawMoney extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            reqUserId: '',
            agencyCode: '',
            dataAgency: '',
            dataType: '',
            types: [],
            reason: '',
            dataQuantity: '',
            dataUnit: '',
            dataDetail: '',
            dataTotal: '',
            arrayInput: [{ dataDetail: '', dataQuantity: 0, dataUnit: 0 }],
            total: [{ dataTotal: 0 }],
            dataFile: [],
            file: [],
            setDefaultValue: true,
            userOptions: [],
            sum: 0,
            approvalFlowUser: [],
            isAllAcknowledge: false,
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
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onClickBackPage = () => {
        this.props.onClickBackPage()
    }
    onChangeRadio = (e, { value }) => {
        this.setState({ dataType: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onClickResetDataTable = () => {
        this.setState({ dataQuantity: 0, dataUnit: 0, dataTotal: 0, dataDetail: '' })
    }

    addRow = () => {
        const { arrayInput } = this.state
        let emptyObj = {
            dataDetail: '',
            dataQuantity: 0,
            dataUnit: 0
            // dataTotal: ''
        }
        let setArray = arrayInput
        setArray.push(emptyObj)
        this.setState({ arrayInput: setArray }, () => {
            this.onReceiveDataButton()
        })
    }
    deleteRow = (i) => {
        const { arrayInput } = this.state
        let setArray = arrayInput
        setArray.splice(i, 1)
        this.setState({ arrayInput: setArray }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeEditor = (value) => {
        this.setState({ reason: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeItemDataDetail = (e, i) => {
        const { arrayInput } = this.state
        let receiveValue = arrayInput
        receiveValue[i].dataDetail = e.target.value
        receiveValue.forEach((el, index) => {
            if (index === i) {
                el.dataDetail = e.target.value
            }
        })
        this.setState({ arrayInput: receiveValue }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeItemDataQuantity = (e, i) => {
        const { arrayInput } = this.state
        let receiveValue = arrayInput
        receiveValue[i].dataQuantity = e.target.value
        receiveValue.forEach((el, index) => {
            if (index === i) {
                el.dataQuantity = e.target.value
            }
        })
        this.setState({ arrayInput: receiveValue }, () => {
            this.onReceiveDataButton()
            this.onChangeTotal(i)
        })
    }
    onChangeItemDataUnit = (e, i) => {
        const { arrayInput } = this.state
        let receiveValue = arrayInput
        receiveValue[i].dataUnit = e.target.value
        receiveValue.forEach((el, index) => {
            if (index === i) {
                el.dataUnit = e.target.value
            }
        })
        this.setState({ arrayInput: receiveValue }, () => {
            this.onReceiveDataButton()
            this.onChangeTotal(i)
        })
    }
    onChangeTotal = () => {
        const { arrayInput } = this.state

        let result = arrayInput.map((s) => s.dataQuantity * s.dataUnit)
        let sum = result.reduce(function (prev, curr) {
            return prev + curr
        }, 0)
        this.setState({ sum: sum }, () => {
            this.onReceiveDataButton()
        })
    }

    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    setDefaultValue = () => {
        const { allUser, isCreate, documentByID, typeOptions } = this.props
        let radioType = checkArrayAlready(typeOptions) && typeOptions[0].id
        const { user_id } = getAllCookies()
        const delegateIds = JSON.parse(getDelegateToMe())
        let userId = !isCreate && documentByID && documentByID.document.reqUserId ? documentByID.document.reqUserId : user_id
        let userOptionSelect = [user_id, ...delegateIds, userId]
        userOptionSelect = [...new Set(userOptionSelect)]
        const newOptionsUser = allUser.filter((val) => userOptionSelect.includes(val.id))
        const userOptions = setDefaultUserDropdown(newOptionsUser)
        if (userOptions.length > 0) {
            const userTeam = userOptions.filter((val) => val.id === user_id)
            let obj = userTeam[0]
            this.setState({ agencyCode: obj.team.costCenterId, dataAgency: obj.team.nameTh })
        } else {
            this.setState({ agencyCode: '', dataAgency: '' })
        }
        let obj = {
            dataDetail: '',
            dataQuantity: 0,
            dataUnit: 0
        }
        this.setState(
            {
                setDefaultValue: false,
                userOptions: userOptions,
                reqUserId: !isCreate ? documentByID.document.reqUserId : user_id,
                reason: !isCreate ? documentByID.document.reason : '',
                dataType: !isCreate ? documentByID.document.withdrawTypeId : radioType,
                types: checkArrayAlready(typeOptions) && typeOptions,
                isAllAcknowledge: !isCreate ? documentByID.document.isAllAcknowledge : false,
                arrayInput: !isCreate ? documentByID.document.items : [obj],
                sum: !isCreate && documentByID.document.totalPrice,
                canEdit: !isCreate ? documentByID.canEdit : true
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id ||
            (!this.props.isCreate ? this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setDefaultValue()
        }
    }
    render() {
        const {
            arrayInput,
            reqUserId,
            agencyCode,
            dataAgency,
            dataType,
            types,
            reason,
            sum,
            setDefaultValue,
            userOptions,
            // isAllAcknowledge,
            canEdit
        } = this.state
        const { allUser, document, documentByID, isCreate, canEditDocument } = this.props
        console.log('::::canEditDocument::::', !canEdit || (!isCreate && canEditDocument))
        if (setDefaultValue) this.setDefaultValue()
        let isEng = getLanguage() === 'en'
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <Form>
                            <div className="flex flex-wrap doc-card">
                                <div className="w-full lg:w-[40%] ">
                                    <Form.Field
                                        control={Select}
                                        label="รหัสผู้ขอ"
                                        name="reqUserId"
                                        options={userOptions}
                                        placeholder="รหัสผู้ขอ"
                                        value={reqUserId}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <div className="flex-1 lg:mx-6">
                                    <Form.Field
                                        control={Input}
                                        label="รหัสหน่วยงานต้นสังกัด"
                                        name="agencyCode"
                                        placeholder="รหัสหน่วยงานต้นสังกัด"
                                        value={agencyCode}
                                        onChange={this.onChange}
                                        disabled
                                    />
                                </div>
                                <div className="flex-1">
                                    <Form.Field
                                        control={Input}
                                        label="หน่วยงานต้นสังกัด"
                                        name="dataAgency"
                                        placeholder="หน่วยงานต้นสังกัด"
                                        value={dataAgency}
                                        onChange={this.onChange}
                                        disabled
                                    />
                                </div>
                            </div>
                            <br></br>
                            <div>
                                <Form.Field>
                                    <label className="!mb-8">เอกสารขอเบิกเงินประเภท</label>
                                    {checkArrayAlready(types) ? (
                                        <React.Fragment>
                                            {types.map((t, i) => (
                                                <Form.Radio
                                                    label={`${isEng ? t.nameEn : t.nameTh}`}
                                                    name={'dataType'}
                                                    value={t.id}
                                                    onChange={this.onChangeRadio}
                                                    checked={dataType === t.id}
                                                    key={i}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            ))}
                                        </React.Fragment>
                                    ) : (
                                        <React.Fragment></React.Fragment>
                                    )}
                                </Form.Field>
                            </div>
                            <br></br>
                            <Form.Group grouped>
                                <TextEditor
                                    title={t('โปรดระบุเหตุผลในการขอเบิกเงิน')}
                                    name="reason"
                                    value={reason}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <br></br>

                            <div className="doc-card">
                                <div className="flex items-center justify-between">
                                    <p className="text-3xl text-black">รายการการขออนุมัติการเบิกเงิน</p>
                                    <button
                                        onClick={this.addRow}
                                        className="add baseBtn "
                                        disabled={
                                            (checkArrayAlready(arrayInput) && !arrayInput.slice(-1)[0].dataDetail) ||
                                            !canEdit ||
                                            (!isCreate && canEditDocument)
                                        }
                                    >
                                        {t('all.add')}
                                    </button>
                                </div>
                                <br></br>
                                <div>
                                    <Table>
                                        <Table.Header>
                                            <Table.Row>
                                                <Table.HeaderCell className="w-[5%]">ลำดับ</Table.HeaderCell>
                                                <Table.HeaderCell className="w-[22.5%]">รายละเอียด</Table.HeaderCell>
                                                <Table.HeaderCell className="w-[22.5%]"> จำนวน</Table.HeaderCell>
                                                <Table.HeaderCell className="w-[22.5%]"> หน่วยละ</Table.HeaderCell>
                                                <Table.HeaderCell className="w-[22.5%]"> จำนวนเงิน</Table.HeaderCell>
                                                <Table.HeaderCell className="w-[5%]"></Table.HeaderCell>
                                            </Table.Row>
                                        </Table.Header>
                                        {checkArrayAlready(arrayInput) &&
                                            arrayInput.map((value, i) => {
                                                return (
                                                    <React.Fragment>
                                                        <Table.Body>
                                                            <Table.Row>
                                                                <Table.Cell className="w-[5%]">{i + 1}</Table.Cell>
                                                                <Table.Cell className="w-[22.5%]">
                                                                    <Form.Field
                                                                        control={Input}
                                                                        name="dataDetail"
                                                                        placeholder="โปรดใส่รายละเอียด"
                                                                        value={value.dataDetail}
                                                                        onChange={(e) => this.onChangeItemDataDetail(e, i)}
                                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    />
                                                                </Table.Cell>
                                                                <Table.Cell className="w-[22.5%]">
                                                                    <Form.Field
                                                                        control={Input}
                                                                        type="number"
                                                                        name="dataQuantity"
                                                                        placeholder="โปรดใส่จำนวน"
                                                                        value={value.dataQuantity}
                                                                        onChange={(e) => this.onChangeItemDataQuantity(e, i)}
                                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    />
                                                                </Table.Cell>
                                                                <Table.Cell className="w-[22.5%]">
                                                                    <Form.Field
                                                                        control={Input}
                                                                        type="number"
                                                                        name="dataUnit"
                                                                        placeholder="โปรดใส่ราคาต่อ 1 ชิ้น"
                                                                        value={value.dataUnit}
                                                                        onChange={(e) => this.onChangeItemDataUnit(e, i)}
                                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    />
                                                                </Table.Cell>
                                                                <Table.Cell className="w-[22.5%]">
                                                                    <Form.Field
                                                                        disabled
                                                                        control={Input}
                                                                        name="dataUnit"
                                                                        placeholder="ผลรวม"
                                                                        value={value.dataQuantity * value.dataUnit}
                                                                        onChange={this.onChangeTotal}
                                                                    />
                                                                </Table.Cell>
                                                                <Table.Cell className="w-[5%] ">
                                                                    <Icon
                                                                        path={mdiTrashCanOutline}
                                                                        size={1.5}
                                                                        className="text-red-500 cursor-pointer"
                                                                        onClick={
                                                                            !canEdit || (!isCreate && canEditDocument)
                                                                                ? null
                                                                                : () => this.deleteRow(i)
                                                                        }
                                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                    />
                                                                </Table.Cell>
                                                            </Table.Row>
                                                        </Table.Body>
                                                    </React.Fragment>
                                                )
                                            })}
                                    </Table>
                                </div>
                                <div className="flex justify-end">
                                    <div className="">
                                        <label>ผลรวม</label>
                                        <Form.Field
                                            // className="w-[20%]"
                                            disabled
                                            control={Input}
                                            name="dataUnit"
                                            placeholder="ผลรวม"
                                            value={sum ? sum : 0}
                                        />
                                    </div>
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
                            {/* <Form.Group grouped className="!my-8 ">
                                <div>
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
                                </div>
                            </Form.Group> */}
                            <br></br>
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default translate(WithdrawMoney)
