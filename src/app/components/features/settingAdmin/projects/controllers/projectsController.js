import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewProjects from "../views/viewProjects";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteProjects, loadAllProjects } from "../../../../../redux/actions/masterData/projectsAPI";
import { getProjects } from "../../../../../redux/selectors/masterData/projects";


class ProjectController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/project/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/projects/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/project/update/${id}`)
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
        this.props.deleteProjects(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllProjects()
    }

    render() {
        const { t, projects } = this.props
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
                    title={t('common.list') + " " + t('Projects')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewProjects
                    datas={projects}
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
            projects: getProjects(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllProjects() {
                dispatch((loadAllProjects()));
            },
            deleteProjects(id, action) {
                dispatch(deleteProjects(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllProjects()
        }
    })
)(ProjectController);
