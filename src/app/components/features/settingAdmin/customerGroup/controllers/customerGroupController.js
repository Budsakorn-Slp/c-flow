import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewCustomerGroup from "../views/viewCustomerGroup";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteCustomerGroup, loadAllCustomerGroup } from "../../../../../redux/actions/masterData/customerGroupAPI";
import { getCustomerGroups, getCanChangeCustomerGroups } from "../../../../../redux/selectors/masterData/customerGroup";


class CustomerGroupController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/customerGroup/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/customerGroup/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/customerGroup/update/${id}`)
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
        this.props.deleteCustomerGroup(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllCustomerGroup()
    }

    render() {
        const { t, customerGroups, canChangeCustomerGroups } = this.props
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
                    title={t('common.list') + " " + t('menu.customerGroup')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canChangeCustomerGroups}
                />
                <ViewCustomerGroup
                    datas={customerGroups}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                    isCanAction={canChangeCustomerGroups}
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
            customerGroups: getCustomerGroups(state),
            canChangeCustomerGroups: getCanChangeCustomerGroups(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllCustomerGroup() {
                dispatch(loadAllCustomerGroup());
            },
            deleteCustomerGroup(id, action) {
                dispatch(deleteCustomerGroup(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllCustomerGroup()
        }
    })
)(CustomerGroupController);
