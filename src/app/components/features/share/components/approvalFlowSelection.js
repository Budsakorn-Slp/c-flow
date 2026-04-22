import React from 'react'
import { Table, Form, Select } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import Icon from '@mdi/react'
import { mdiTrashCanOutline, mdiArrowUpBold, mdiArrowDownBold } from '@mdi/js'
import { checkArrayAlready, checkEqualRequestState, setDefaultUserDropdown } from '../../../../constant'
class ApprovalFlowSelection extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isSetData: true,
            users: [],
            approvalSelection: [],
            listApproval: [],
            approvalIds: [],
            freezApproval: [],
            firstIdx: 0,
            lastIdx: 0,
            fixApprovalIdx: 0,
            canEdit: true,
            canInsertApproveFlow: false,
            freezUsers: []
        }
    }
    onChangeUser = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    onClickAdd = () => {
        const { listApproval, users, approvalSelection } = this.state
        let setReceive = checkArrayAlready(listApproval) ? listApproval : []
        let updateUserSelect = users
        const filteredArray = updateUserSelect.filter((val) => approvalSelection.includes(val.id))
        filteredArray.map((val) => {
            val.defaultApproval = false
            val.employeeCode = val.empId
            val.userId = val.id
            val.user = val
            setReceive.unshift(val)
            return val
        })
        this.setState({ listApproval: setReceive, lastIdx: setReceive.length - this.state.fixApprovalIdx - 1 }, () => {
            this.setState({ approvalSelection: [] })
            this.setUserApprovalList()
            this.fetchUserList()
        })
    }
    setData = () => {
        const { approvalFlow, documentData, users, isCreate } = this.props
        let receiveApproval = checkArrayAlready(approvalFlow.fixApprovalUser) ? approvalFlow.fixApprovalUser : []
        receiveApproval = checkArrayAlready(receiveApproval)
            ? receiveApproval.map((val) => {
                  val.defaultApproval = true
                  return val
              })
            : []

        let updateApproval = []

        if (!isCreate && documentData && !checkEqualRequestState(documentData)) {
            let approvalFlowById = checkArrayAlready(documentData.approveFlow) ? documentData.approveFlow : []
            approvalFlowById = checkArrayAlready(approvalFlowById)
                ? approvalFlowById.map((val) => {
                      val.defaultApproval = false
                      return val
                  })
                : []

            if (checkArrayAlready(approvalFlowById) && !checkArrayAlready(receiveApproval)) {
                updateApproval = approvalFlowById
            } else if (!checkArrayAlready(approvalFlowById) && checkArrayAlready(receiveApproval)) {
                updateApproval = receiveApproval
            } else if (!checkArrayAlready(approvalFlowById) && !checkArrayAlready(receiveApproval)) {
                updateApproval = []
            } else {
                approvalFlowById = approvalFlowById.map((val) => {
                    receiveApproval.map((element) => {
                        if (val.userId === element.userId) {
                            val.defaultApproval = true
                        }
                        return element
                    })
                    return val
                })
                updateApproval = approvalFlowById
            }
        } else {
            updateApproval = receiveApproval
        }

        const fixApprovalIdx = checkArrayAlready(approvalFlow.fixApprovalUser) ? approvalFlow.fixApprovalUser.length : 0
        const updateUsers = users ? (checkArrayAlready(users) ? setDefaultUserDropdown(users) : []) : []
        this.setState(
            {
                isSetData: false,
                freezApproval: receiveApproval,
                listApproval: updateApproval,
                fixApprovalIdx: fixApprovalIdx,
                canEdit: !checkEqualRequestState(documentData) ? documentData.canEdit : true,
                lastIdx: updateApproval.length - fixApprovalIdx - 1,
                freezUsers: updateUsers,
                users: updateUsers,
                canInsertApproveFlow: approvalFlow ? approvalFlow.canInsertApproveFlow : false
            },
            () => {
                this.setUserApprovalList()
                this.fetchUserList()
            }
        )
    }
    changeTableData = (mode, index) => {
        const { listApproval } = this.state
        let newDatas = [...listApproval]
        if (mode === 'up') {
            newDatas[index - 1] = listApproval[index]
            newDatas[index] = listApproval[index - 1]
        } else if (mode === 'down') {
            newDatas[index] = listApproval[index + 1]
            newDatas[index + 1] = listApproval[index]
        } else if (mode === 'delete') {
            newDatas = listApproval.filter((b, i) => i !== index)
        } else {
            console.log('Out of case!')
        }
        this.setState({ listApproval: newDatas, lastIdx: newDatas.length - this.state.fixApprovalIdx - 1 }, () => {
            this.setUserApprovalList()
            this.fetchUserList()
        })
    }
    setUserApprovalList = () => {
        this.props.setUserApprovalList(this.state.listApproval)
    }
    fetchUserList = () => {
        const { freezUsers, listApproval } = this.state
        if (checkArrayAlready(freezUsers) && checkArrayAlready(listApproval)) {
            const filteredUserList = freezUsers.filter((val) => !listApproval.some((element) => element.userId === val.id))
            this.setState({ users: filteredUserList })
        }
    }
    componentDidUpdate(prevProps) {
        if (
            (prevProps.documentByID && prevProps.documentByID.id !== this.props.documentByID.id) ||
            (!this.props.isCreate ? prevProps.documentByID && this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setData()
        }
    }
    render() {
        const { t, canEditDocument, disabled } = this.props
        const { isSetData, users, approvalSelection, listApproval, lastIdx, canEdit, canInsertApproveFlow } = this.state
        if (isSetData) this.setData()
        return (
            <React.Fragment>
                <div className="my-4">
                    <Form.Group className="!flex mb-2">
                        <Form.Field
                            // required
                            control={Select}
                            search
                            label={t('core.approvalHierarchy')}
                            name="approvalSelection"
                            value={approvalSelection}
                            onChange={this.onChangeUser}
                            options={users}
                            width={10}
                            fluid
                            multiple
                            selection
                            clearable
                            className="!min-w-[50%] !text-xl"
                            disabled={disabled || !canInsertApproveFlow}
                        />
                        <button
                            className=" add  self-end baseBtn !my-4 !mb-4 lg:!my-0 lg:!mb-0"
                            onClick={() => this.onClickAdd()}
                            disabled={disabled || !canInsertApproveFlow}
                        >
                            {t('generalAdmin.add')}
                        </button>
                    </Form.Group>
                    {/* website */}
                    <Form.Group className={` ${checkArrayAlready(listApproval) ? '!border !rounded-md !ml-[1px] !hidden lg:!block' : ''}`}>
                        {checkArrayAlready(listApproval) ? (
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.HeaderCell className="!text-2xl">{t('generalAdmin.sequence')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl">{t('generalAdmin.employeeCode')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl">{t('generalAdmin.fullName')}</Table.HeaderCell>
                                        {/* <Table.HeaderCell>{t('generalAdmin.agency')}</Table.HeaderCell> */}
                                        <Table.HeaderCell></Table.HeaderCell>
                                        <Table.HeaderCell></Table.HeaderCell>
                                    </Table.Row>
                                </Table.Header>
                                {checkArrayAlready(listApproval) &&
                                    listApproval.map((s, i) => {
                                        return (
                                            <Table.Body key={i}>
                                                <Table.Row>
                                                    <Table.Cell className="!text-2xl">{i + 1}</Table.Cell>
                                                    <Table.Cell className="!text-2xl">{s.user ? s.user.empId : ''}</Table.Cell>
                                                    <Table.Cell className="!text-2xl">{s.user ? s.user.fullNameTH : ''}</Table.Cell>
                                                    {/* <Table.Cell>{s.team ? s.team.nameTh : ''}</Table.Cell> */}
                                                    <Table.Cell className="!bg-transparent ">
                                                        {!s.defaultApproval && canInsertApproveFlow && (
                                                            <div className="flex items-center justify-center">
                                                                {i !== 0 && (
                                                                    <Icon
                                                                        path={mdiArrowUpBold}
                                                                        size={1.5}
                                                                        className={`${
                                                                            canEditDocument ? 'cursor-not-allowed' : 'cursor-pointer'
                                                                        }  hover:text-green-600`}
                                                                        onClick={() => canEdit && !canEditDocument && this.changeTableData('up', i)}
                                                                        disabled={disabled}
                                                                    />
                                                                )}
                                                                {lastIdx !== i && listApproval.length !== 0 && (
                                                                    <Icon
                                                                        path={mdiArrowDownBold}
                                                                        size={1.5}
                                                                        className={`${
                                                                            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
                                                                        }  hover:text-green-600`}
                                                                        onClick={() => !disabled && this.changeTableData('down', i)}
                                                                        disabled={disabled}
                                                                    />
                                                                )}
                                                            </div>
                                                        )}
                                                    </Table.Cell>
                                                    <Table.Cell className="!bg-transparent ">
                                                        {!s.defaultApproval && canInsertApproveFlow && (
                                                            <div className={`flex justify-center items-center `}>
                                                                <Icon
                                                                    path={mdiTrashCanOutline}
                                                                    size={1.5}
                                                                    className={`${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}  text-red-500`}
                                                                    onClick={() => !disabled && this.changeTableData('delete', i)}
                                                                    disabled={disabled}
                                                                />
                                                            </div>
                                                        )}
                                                    </Table.Cell>
                                                </Table.Row>
                                            </Table.Body>
                                        )
                                    })}
                            </Table>
                        ) : (
                            <p className="py-6 text-center text-gray-400">{/* <p>{t('share.noData')}</p> */}</p>
                        )}
                    </Form.Group>
                    {/* mobile */}
                    <div className="flex flex-col justify-between mt-4 overflow-auto lg:hidden">
                        {checkArrayAlready(listApproval) ? (
                            listApproval.map((s, i) => {
                                return (
                                    <div className="flex p-3 py-4 bg-white border rounded-md" key={i}>
                                        <div className="flex-1">{s.user ? s.user.empId : ''}</div>
                                        <div className="w-[70%] truncate px-2">{s.user ? s.user.fullNameTH : ''}</div>
                                        <div className="!bg-transparent w-[10%]">
                                            {!s.defaultApproval && canInsertApproveFlow && (
                                                <div className="flex items-center justify-center">
                                                    {i !== 0 && (
                                                        <Icon
                                                            path={mdiArrowUpBold}
                                                            size={1.5}
                                                            className="cursor-pointer hover:text-green-600"
                                                            onClick={() => !disabled && this.changeTableData('up', i)}
                                                            disabled={disabled}
                                                        />
                                                    )}
                                                    {lastIdx !== i && listApproval.length !== 0 && (
                                                        <Icon
                                                            path={mdiArrowDownBold}
                                                            size={1.5}
                                                            className="cursor-pointer hover:text-green-600"
                                                            onClick={() => !disabled && this.changeTableData('down', i)}
                                                            disabled={disabled}
                                                        />
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <div className="!bg-transparent w-[10%]">
                                            {!s.defaultApproval && canInsertApproveFlow && (
                                                <div className="flex items-center justify-center">
                                                    <Icon
                                                        path={mdiTrashCanOutline}
                                                        size={1.5}
                                                        className="text-red-500 cursor-pointer"
                                                        onClick={() => !disabled && this.changeTableData('delete', i)}
                                                        disabled={disabled}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p className="py-6 text-center text-gray-400">{/* <p>{t('share.noData')}</p> */}</p>
                        )}
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

ApprovalFlowSelection.defaultProps = {
    approvalFlow: [],
    documentData: [],
    users: []
}
export default translate(ApprovalFlowSelection)
