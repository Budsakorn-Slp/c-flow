import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewProjectStrategicObj from "../views/viewProjectStrategicObj";
import HeaderForm from "../../../component/headerForm";
import ModalConfirmRemove from "../../../../settingAdmin/component/modalConfirmRemove";
import { deleteProjectStrategicObj, loadAllProjectStrategicObj } from "../../../../../../redux/actions/masterData/ProjectStrategicObjAPI";
import { getProjectStrategicObjs } from "../../../../../../redux/selectors/masterData/projectStrategicObj";


class ProjectStrategicObjController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/projectStrategicObj/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/projectStrategicObj/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/projectStrategicObj/update/${id}`)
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
        this.props.deleteProjectStrategicObj(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllProjectStrategicObj()
    }

    render() {
        const { t, projectStrategicObjs } = this.props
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
                    title={t('common.list') + " " + t('Project StrategicObj')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewProjectStrategicObj
                    datas={projectStrategicObjs}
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
            projectStrategicObjs: getProjectStrategicObjs(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllProjectStrategicObj() {
                dispatch((loadAllProjectStrategicObj()));
            },
            deleteProjectStrategicObj(id, action) {
                dispatch(deleteProjectStrategicObj(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllProjectStrategicObj()
        }
    })
)(ProjectStrategicObjController);
