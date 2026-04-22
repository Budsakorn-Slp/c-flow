import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewDeliveryMode from "../views/viewDeliveryMode";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteDeliveryMode, loadAllDeliveryMode } from "../../../../../redux/actions/masterData/deliveryModeAPI";
import { getDeliveryModes, getCanChangeDeliveryModes } from "../../../../../redux/selectors/masterData/deliveryMode";


class DeliveryModeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryMode/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/deliveryMode/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryMode/update/${id}`)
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
        this.props.deleteDeliveryMode(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllDeliveryMode()
    }

    render() {
        const { t, deliveryModes , canChangeDeliveryModes} = this.props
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
                    title={t('common.list') + " " + t('menu.deliveryMode')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canChangeDeliveryModes}
                />
                <ViewDeliveryMode
                    datas={deliveryModes}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                    isCanAction={canChangeDeliveryModes}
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
            deliveryModes: getDeliveryModes(state),
            canChangeDeliveryModes: getCanChangeDeliveryModes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllDeliveryMode() {
                dispatch(loadAllDeliveryMode());
            },
            deleteDeliveryMode(id, action) {
                dispatch(deleteDeliveryMode(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllDeliveryMode()
        }
    })
)(DeliveryModeController);
