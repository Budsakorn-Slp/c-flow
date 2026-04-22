import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewListLeaveOutSite from "../views/viewListLeaveOutSite";
import { deleteOutSiteType, loadAllOutSiteType } from "../../../../../redux/actions/masterData/outSiteTypeAPI";
import { getHrLeaveOutSiteTypes } from "../../../../../redux/selectors/masterData/outSiteType";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";


class LeaveOutSiteController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/leaveOutSite/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/leaveOutSite/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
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
        this.props.deleteOutSiteType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllOutSiteType()
    }

    render() {
        const { t, hrtLeaveOutSiteTypes } = this.props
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
                    title={t('common.list') + " " + t('menu.leaveOutSite')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewListLeaveOutSite
                    datas={hrtLeaveOutSiteTypes}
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
            hrtLeaveOutSiteTypes: getHrLeaveOutSiteTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllOutSiteType() {
                dispatch((loadAllOutSiteType()));
            },
            deleteOutSiteType(id, action) {
                dispatch(deleteOutSiteType(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllOutSiteType()
        }
    })
)(LeaveOutSiteController);
