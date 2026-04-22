import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewProjectMemberRole from "../views/viewProjectMemberRole";
import HeaderForm from "../../../component/headerForm";
import ModalConfirmRemove from "../../../../settingAdmin/component/modalConfirmRemove";
import { deleteProjectMemberRole, loadAllProjectMemberRole } from "../../../../../../redux/actions/masterData/projectMemberRoleAPI";
import { getProjectMemberRoles } from "../../../../../../redux/selectors/masterData/projectMemberRole";


class ProjectMemberRoleController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/projectMemberRole/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/projectMemberRole/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/projectMemberRole/update/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: "" })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteProjectMemberRole(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllProjectMemberRole()
    }

    render() {
        const { t, projectMemberRoles } = this.props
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
                    title={t('common.list') + " " + t('Project MemberRole')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewProjectMemberRole
                    datas={projectMemberRoles}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                />
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            projectMemberRoles: getProjectMemberRoles(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllProjectMemberRole() {
                dispatch((loadAllProjectMemberRole()));
            },
            deleteProjectMemberRole(id, action) {
                dispatch(deleteProjectMemberRole(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllProjectMemberRole()
        }
    })
)(ProjectMemberRoleController);
