/* eslint-disable jsx-a11y/alt-text */
import React from 'react'
import { Table, Form, Select } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import Icon from '@mdi/react'
import { mdiTrashCanOutline } from '@mdi/js'
import { checkArrayAlready, checkEqualRequestState, setDefaultUserDropdown } from '../../../../constant'
import dayjs from 'dayjs'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import ModalConfirmRemove from '../../settingAdmin/component/modalConfirmRemove'
class CommentDocumentList extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            isSetData: true,
            users: [],
            personViewer: '',
            listApproval: [],
            approvalIds: [],
            freezApproval: [],
            firstIdx: 0,
            lastIdx: 0,
            fixApprovalIdx: 0,
            canEdit: true,
            canInsertApproveFlow: false,
            listComments: [],
            userIds: [],
            viewerList: [],
            freezUsers: [],
            isOpenConfirmModal: false,
            rowDeleteId: '',
            freezUserIds: []
        }
    }

    setData = () => {
        const { documentData, users, isCreate, disabled } = this.props
        let setIdsUser = []
        let setIdsUserFreez = []
        if (!isCreate && documentData && !checkEqualRequestState(documentData)) {
            if (checkArrayAlready(documentData.comments)) {
                this.setState({ listComments: documentData.comments })
            }
            if (checkArrayAlready(documentData.approveFlow)) {
                documentData.approveFlow.forEach((val) => {
                    setIdsUser.push(val.userId)
                    setIdsUserFreez.push(val.userId)
                })
            }
            if (checkArrayAlready(documentData.viewers)) {
                documentData.viewers.forEach((val) => {
                    setIdsUser.push(val.viewerUserId)
                })
            }
            if (documentData.document) {
                setIdsUser.push(documentData.document.reqUserId)
                setIdsUserFreez.push(documentData.document.reqUserId)
            }
        }
        setIdsUser = [...new Set(setIdsUser)]
        setIdsUserFreez = [...new Set(setIdsUserFreez)]
        const updateUsers = users ? (checkArrayAlready(users) ? setDefaultUserDropdown(users) : []) : []
        const freezUsers = users ? (checkArrayAlready(users) ? setDefaultUserDropdown(users) : []) : []
        this.setState(
            {
                isSetData: false,
                canEdit: !isCreate && documentData ? documentData.isShowAddViewerButton : false,
                users: updateUsers,
                userIds: setIdsUser,
                freezUserIds: setIdsUserFreez,
                freezUsers: freezUsers
            },
            () => {
                this.fetchUserList()
            }
        )
    }
    fetchUserList = () => {
        const { users, userIds, freezUsers } = this.state
        let updateUserList = [...users]
        if (checkArrayAlready(updateUserList) && checkArrayAlready(userIds)) {
            const filteredUserList = updateUserList.filter((val) => !userIds.some((element) => element === val.id))
            const viewerList = freezUsers.filter((val) => userIds.some((element) => element === val.id))
            this.setState({ users: filteredUserList, viewerList: viewerList })
        }
    }
    onClickAdd = () => {
        const { personViewer } = this.state
        let usersIds = [...this.state.userIds]
        this.props.addViewer(personViewer)
        usersIds.push(personViewer)
        this.setState({ personViewer: '', userIds: usersIds }, () => {
            this.fetchUserList()
        })
    }
    onClickDeleteViewer = (userId) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: userId })
    }
    removeAction = () => {
        const { rowDeleteId } = this.state
        let usersIds = [...this.state.userIds]
        let updateIds = []
        if (checkArrayAlready(usersIds)) {
            updateIds = usersIds.filter((val) => val !== rowDeleteId)
        }
        this.setState({ userIds: updateIds, isOpenConfirmModal: false, rowDeleteId: '' }, () => {
            this.fetchUserList()
        })
        this.props.onClickDeleteViewer(rowDeleteId)
    }
    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: '' })
    }
    onChangeUser = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    getImageUser = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${id}`
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg'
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
        const { t, documentData, disabled } = this.props
        const { isSetData, users, personViewer, canEdit, listComments, viewerList, isOpenConfirmModal, freezUserIds } = this.state
        if (isSetData) this.setData()
        let isCanEdit = canEdit && disabled
        return (
            <React.Fragment>
                <div className="my-4">
                    <Form.Group className="!flex mb-2">
                        <Form.Field
                            control={Select}
                            search
                            label={t('comment.selectViewer')}
                            name="personViewer"
                            value={personViewer}
                            onChange={this.onChangeUser}
                            options={users}
                            width={10}
                            fluid
                            selection
                            className="!min-w-[50%] !text-xl"
                            disabled={isCanEdit}
                        />
                        <button className=" add  self-end baseBtn !my-4 !mb-4 lg:!my-0 lg:!mb-0" onClick={() => this.onClickAdd()} disabled={isCanEdit}>
                            {t('generalAdmin.add')}
                        </button>
                    </Form.Group>
                    <div className="flex flex-wrap w-full bg-white bg-opacity-80 rounded-md mb-4 mt-4 lg:mt-0 justify-center lg:justify-start">
                        {viewerList.map((user, i) => (
                            <div key={user.id} className="p-4 flex flex-col items-center justify-center w-[120px]">
                                <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-[4px] border-white bg-gray-300 relative">
                                    <img className="h-full w-full rounded-full object-cover" src={this.getImageUser(user.id)} alt={user.username} />
                                    {!freezUserIds.includes(user.id) && (
                                        <div
                                            className={`w-8 h-8 rounded-full absolute bg-white flex justify-center items-center -right-1 -bottom-1 cur ${
                                                isCanEdit ? 'cursor-not-allowed' : 'hover:cursor-pointer'
                                            }`}
                                            onClick={!isCanEdit ? () => this.onClickDeleteViewer(user.id) : null}
                                        >
                                            <Icon path={mdiTrashCanOutline} size={1.2} className="text-red-500" />
                                        </div>
                                    )}
                                </div>
                                <div className="w-full truncate text-xl text-center">{user.username}</div>
                            </div>
                        ))}
                    </div>
                    {/* website */}
                    <Form.Group className={` ${checkArrayAlready(listComments) ? '!border !rounded-md !ml-[1px] !hidden lg:!block' : ''}`}>
                        {checkArrayAlready(listComments) ? (
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        {/* <Table.HeaderCell className="!text-2xl">{t('generalAdmin.sequence')}</Table.HeaderCell> */}
                                        <Table.HeaderCell className="!text-2xl w-[10%] text-center">{t('comment.empId')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl w-[20%]">{t('comment.commentBy')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl">{t('comment.msg')}</Table.HeaderCell>
                                        <Table.HeaderCell className="!text-2xl w-[15%] text-center">{t('comment.createDate')}</Table.HeaderCell>
                                        {/* <Table.HeaderCell>{t('generalAdmin.agency')}</Table.HeaderCell> */}
                                        {/* <Table.HeaderCell></Table.HeaderCell> */}
                                    </Table.Row>
                                </Table.Header>
                                {checkArrayAlready(listComments) &&
                                    listComments.map((s, i) => {
                                        return (
                                            <Table.Body key={i}>
                                                <Table.Row>
                                                    <Table.Cell className="!text-2xl w-[10%] text-center">
                                                        {s.createBy ? s.createBy.empId : ''}
                                                    </Table.Cell>
                                                    <Table.Cell className="!text-2xl w-[20%]">{s.createBy ? s.createBy.fullNameTH : ''}</Table.Cell>
                                                    <Table.Cell className="!text-2xl">{s.message ? s.message : '-'}</Table.Cell>
                                                    <Table.Cell className="!text-2xl  w-[15%] text-center">
                                                        {s.createDateTime ? dayjs(s.createDateTime).format('DD/MM/YYYY, HH:mm') : '-'}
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
                        {checkArrayAlready(listComments) ? (
                            listComments.map((s, i) => {
                                return (
                                    <div className="flex border rounded-md bg-white p-3 py-4" key={i}>
                                        <div className="flex flex-col  w-full">
                                            <div className="flex w-full">
                                                <div className="flex-1">{s.createBy ? s.createBy.empId : ''}</div>
                                                <div className="w-[70%] truncate px-2">{s.createBy ? s.createBy.fullNameTH : ''}</div>
                                            </div>
                                            <div className="flex ">
                                                <div className="w-full  px-2">{s.message ? s.message : ''}</div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p className="text-center text-gray-400 py-6">{/* <p>{t('share.noData')}</p> */}</p>
                        )}
                    </div>
                    <ModalConfirmRemove
                        isOpenConfirmModal={isOpenConfirmModal}
                        close={this.backAction}
                        backFn={this.backAction}
                        remove={this.removeAction}
                    />
                </div>
            </React.Fragment>
        )
    }
}

CommentDocumentList.defaultProps = {
    approvalFlow: [],
    documentData: [],
    users: []
}
export default translate(CommentDocumentList)
