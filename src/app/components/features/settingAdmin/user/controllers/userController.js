import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
// import 'react-toastify/dist/ReactToastify.css';
import UserManageView from '../views/listUser'
import { loadUsers } from '../../../../../redux/actions/users'
import { getUsers, getCanActionsUser } from '../../../../../redux/selectors/users'
import HeaderForm from '../../component/headerForm'
import ModalConfirmRemove from '../../component/modalConfirmRemove'

class UserManageController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/user/view/${id}`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/user/update/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/user/create`)
    }

    stopFn = (id) => {
        this.props.history.replace(`/adminSetting/user/updateEndWorking/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: '' })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteUser(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllUser()
    }

    render() {
        const { t, userList, canActionsUser } = this.props
        const { isOpenConfirmModal } = this.state
        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + ' ' + t('menu.user')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canActionsUser}
                />
                <UserManageView datas={userList} viewFn={this.viewFn} updateFn={this.updateFn} deleteFn={this.deleteFn} stopFn={this.stopFn}  isCanAction={canActionsUser}/>
            </React.Fragment>
            // <React.Fragment>
            //     <div className="!flex !justify-end !mb-4 ">
            //         <Button className="btnBlue baseBtn" onClick={this.toPageCreateUser}>
            //             <div className="wrapperIconBtn">
            //                 <Icon path={mdiPlus} size={1.2} />
            //             </div>
            //             <div className="wrapperContentBtn textBtn">Create</div>
            //         </Button>
            //     </div>
            //     <Transition visible={confirmDelete} animation="scale" duration={500}>
            //         <Modal closeIcon open={confirmDelete} onClose={this.closeDeleteModal}>
            //             <div className="w-full">
            //                 <div className="relative p-4 py-12 w-full flex justify-center flex-col items-center">
            //                     <p className="text-2xl mb-1 ">End working date</p>
            //                     <Input
            //                         placeholder="End working date"
            //                         name="endWorkingDate"
            //                         value={endWorkingDate}
            //                         onChange={this.onChange}
            //                         type="date"
            //                         className="!w-1/2"
            //                     />
            //                 </div>
            //             </div>
            //             <Modal.Actions>
            //                 <div className="flex justify-center">
            //                     <Button className="btnBlue baseBtn" onClick={this.onSubmitDeleteUser} disabled={!endWorkingDate}>
            //                         <div className="wrapperIconBtn">
            //                             <Icon path={mdiCheck} size={1.2} />
            //                         </div>
            //                         <div className="wrapperContentBtn textBtn">Submit</div>
            //                     </Button>
            //                     <Button className="btnRed baseBtn" onClick={this.closeDeleteModal}>
            //                         <div className="wrapperIconBtn">
            //                             <Icon path={mdiClose} size={1.2} />
            //                         </div>
            //                         <div className="wrapperContentBtn textBtn">Cancel</div>
            //                     </Button>
            //                 </div>
            //             </Modal.Actions>
            //         </Modal>
            //     </Transition>
            //     {userList !== REQUEST_STATE ? (
            //         <UserManageView
            //             datas={userList}
            //             back={this.backToPageUser}
            //             toPageUpdateUser={this.toPageUpdateUser}
            //             toPageViewUser={this.toPageViewUser}
            //             deleteUser={this.deleteUser}
            //         />
            //     ) : (
            //         <p className="text-center text-gray-400">No Data</p>
            //     )}
            // </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            userList: getUsers(state),
            canActionsUser: getCanActionsUser(state)
        }),
        (dispatch) => ({
            loadUsers() {
                dispatch(loadUsers())
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadUsers()
        }
    })
)(UserManageController)
