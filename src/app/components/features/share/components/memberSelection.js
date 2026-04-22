import React from 'react'
import { Table, Form, Select } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import Icon from '@mdi/react'
import { mdiTrashCanOutline } from '@mdi/js'
import { checkArrayAlready, setDefaultUserDropdown } from '../../../../constant'
import { getAllCookies } from '../../../../../lib'
import ModalConfirmRemove from '../../settingAdmin/component/modalConfirmRemove'
class MemberSelection extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isSetData: true,
            users: [],
            memberSelection: [],
            listMember: [],
            memberIds: [],
            freezMember: [],
            firstIdx: 0,
            lastIdx: 0,
            fixApprovalIdx: 0,
            canEdit: true,
            isOpenConfirmModal: false,
            rowDeleteIdx: null,
            rowDeleteId: null,
            freezUsers: []
        }
    }
    onChangeUser = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    onChangeUserRole = (e, { name, value, idx }) => {
        const { listMember } = this.state
        let updateMember = listMember
        updateMember[idx][name] = value
        this.setState({ listMember: updateMember }, () => {
            this.memberSelectionUser()
        })
    }

    onClickAdd = () => {
        const { listMember, users, memberSelection, memberIds } = this.state
        let setReceive = checkArrayAlready(listMember) ? listMember : []
        let updateUserSelect = users
        let updateMemberIds = [...memberIds]
        const filteredArray = updateUserSelect.filter((val) => memberSelection.includes(val.id))
        filteredArray.map((val) => {
            val.defaultApproval = false
            val.employeeCode = val.empId
            val.userId = val.id
            val.user = val
            setReceive.push(val)
            updateMemberIds.push(val.id ? val.id : val.userId)
            return val
        })
        this.setState({ listMember: setReceive, memberIds: updateMemberIds }, () => {
            this.setState({ memberSelection: [] })
            this.memberSelectionUser()
        })
    }
    setData = () => {
        const { members, users } = this.props
        const { user_id } = getAllCookies()
        let setReceive = []
        const updateUsers = users ? (checkArrayAlready(users) ? setDefaultUserDropdown(users) : []) : []
        let memberIds = []
        if (checkArrayAlready(members)) {
            members.forEach((element) => {
                memberIds.push(element.userId)
                setReceive.push(element)
            })
        } else {
            memberIds = [user_id]
            const filteredArray = updateUsers.filter((val) => memberIds.includes(val.id))
            filteredArray.map((val) => {
                val.defaultApproval = false
                val.employeeCode = val.empId
                val.userId = val.id
                val.user = val
                setReceive.push(val)
                return val
            })
        }
        this.setState(
            {
                isSetData: false,
                users: updateUsers,
                memberIds: memberIds,
                listMember: setReceive,
                freezUsers: updateUsers
            },
            () => {
                this.memberSelectionUser()
            }
        )
    }
    changeTableData = (mode, index, userId) => {
        const { listMember } = this.state
        let newDatas = [...listMember]
        if (mode === 'up') {
            newDatas[index - 1] = listMember[index]
            newDatas[index] = listMember[index - 1]
        } else if (mode === 'down') {
            newDatas[index] = listMember[index + 1]
            newDatas[index + 1] = listMember[index]
        } else if (mode === 'delete') {
            this.setState({ isOpenConfirmModal: true, rowDeleteIdx: index, rowDeleteId: userId })
        } else {
            console.log('Out of case!')
        }
        this.setState({ listMember: newDatas }, () => {
            this.memberSelectionUser()
        })
    }
    removeAction = () => {
        const { listMember, memberIds } = this.state
        let newDatas = listMember.filter((b, i) => i !== this.state.rowDeleteIdx)
        let updateMemberIds = memberIds.filter((b, i) => b !== this.state.rowDeleteId)
        this.setState({ listMember: newDatas, memberIds: updateMemberIds }, () => {
            this.memberSelectionUser()
            this.setState({ isOpenConfirmModal: false })
        })
    }
    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteIdx: null })
    }
    memberSelectionUser = () => {
        this.fetchUserList()
        this.props.memberSelectionUser(this.state.listMember)
    }
    fetchUserList = () => {
        const { freezUsers, memberIds } = this.state
        if (checkArrayAlready(freezUsers) && checkArrayAlready(memberIds)) {
            const filteredUserList = freezUsers.filter((val) => !memberIds.some((element) => element === val.id))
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
        const { t, projectMemberRole, canEdit, members } = this.props
        const { isSetData, users, memberSelection, listMember, isOpenConfirmModal } = this.state
        if (isSetData) this.setData()
        return (
            <React.Fragment>
                <div className="my-4">
                    <Form.Group className="!flex mb-2">
                        <Form.Field
                            required
                            control={Select}
                            search
                            label={t('core.member')}
                            name="memberSelection"
                            value={memberSelection}
                            onChange={this.onChangeUser}
                            options={users}
                            width={10}
                            fluid
                            multiple
                            selection
                            clearable
                            className="!min-w-[50%] !text-xl"
                            disabled={!canEdit}
                        />
                        <button
                            className=" add  self-end baseBtn !my-4 !mb-4 lg:!my-0 lg:!mb-0"
                            onClick={() => this.onClickAdd()}
                            disabled={!canEdit}
                        >
                            {t('generalAdmin.add')}
                        </button>
                    </Form.Group>
                    {/* website */}
                    <Form.Group className={` ${checkArrayAlready(members) ? '!border !rounded-md !ml-[1px] !hidden lg:!block' : ''}`}>
                        {checkArrayAlready(members) ? (
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.HeaderCell className="!text-2xl w-[10%]">{t('generalAdmin.sequence')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl w-[15%]">{t('generalAdmin.employeeCode')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl">{t('generalAdmin.fullName')}</Table.HeaderCell>
                                        <Table.HeaderCell className="text-center">{t('projects.memberRole')}</Table.HeaderCell>
                                        <Table.HeaderCell className="w-[10%]"></Table.HeaderCell>
                                    </Table.Row>
                                </Table.Header>
                                {checkArrayAlready(members) &&
                                    members.map((s, i) => {
                                        return (
                                            <Table.Body key={i} className="table-body-non-overflow-y">
                                                <Table.Row>
                                                    <Table.Cell className="!text-2xl w-[10%]">{i + 1}</Table.Cell>
                                                    <Table.Cell className="!text-2xl w-[15%]">{s.user ? s.user.empId : s.empId}</Table.Cell>
                                                    <Table.Cell className="!text-2xl">{s.user ? s.user.fullNameTH : s.fullNameTH}</Table.Cell>
                                                    <Table.Cell className="!bg-transparent ">
                                                        <Form.Field
                                                            required
                                                            control={Select}
                                                            search
                                                            name="memberRoleId"
                                                            value={s.memberRoleId}
                                                            onChange={this.onChangeUserRole}
                                                            idx={i}
                                                            options={projectMemberRole}
                                                            width={10}
                                                            fluid
                                                            selection
                                                            className="!min-w-[50%] !text-xl"
                                                            disabled={!canEdit}
                                                        />
                                                    </Table.Cell>
                                                    <Table.Cell className="!bg-transparent w-[10%]">
                                                        <div className="flex justify-center items-center">
                                                            <Icon
                                                                path={mdiTrashCanOutline}
                                                                size={1.5}
                                                                className="cursor-pointer text-red-500"
                                                                onClick={() => canEdit && this.changeTableData('delete', i, s.userId)}
                                                                disabled={!canEdit}
                                                            />
                                                        </div>
                                                    </Table.Cell>
                                                </Table.Row>
                                            </Table.Body>
                                        )
                                    })}
                            </Table>
                        ) : (
                            <p className="text-center text-gray-400 py-6">{/* <p>{t('share.noData')}</p> */}</p>
                        )}
                    </Form.Group>
                    {/* mobile */}
                    <div className="flex flex-col lg:hidden  mt-4 overflow-auto justify-between">
                        {checkArrayAlready(members) ? (
                            members.map((s, i) => {
                                return (
                                    <div className="flex border rounded-md bg-white p-3 py-4" key={i}>
                                        <div className="w-[15%]">{s.user ? s.user.empId : s.empId}</div>
                                        <div className="w-[70%] truncate px-2">{s.user ? s.user.fullNameTH : s.fullNameTH}</div>
                                        <div className="!bg-transparent">
                                            <Form.Field
                                                required
                                                control={Select}
                                                search
                                                name="memberRoleId"
                                                value={s.memberRoleId}
                                                onChange={this.onChangeUserRole}
                                                idx={i}
                                                options={projectMemberRole}
                                                width={10}
                                                fluid
                                                selection
                                                className="!min-w-[50%] !text-xl"
                                                disabled={!canEdit}
                                            />
                                        </div>
                                        <div className="!bg-transparent w-[10%]">
                                            <div className="flex justify-center items-center">
                                                <Icon
                                                    path={mdiTrashCanOutline}
                                                    size={1.5}
                                                    className="cursor-pointer text-red-500"
                                                    onClick={() => canEdit && this.changeTableData('delete', i)}
                                                    disabled={!canEdit}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p className="text-center text-gray-400 py-6">{/* <p>{t('share.noData')}</p> */}</p>
                        )}
                    </div>
                </div>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
            </React.Fragment>
        )
    }
}

MemberSelection.defaultProps = {
    approvalFlow: [],
    documentData: [],
    users: []
}
export default translate(MemberSelection)
