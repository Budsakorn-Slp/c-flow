import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewDeliveryTerm from "../views/viewDeliveryTerm";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteDeliveryTerm, loadAllDeliveryTerm } from "../../../../../redux/actions/masterData/deliveryTermAPI";
import { getDeliveryTerms, getCanChangeDeliveryTerms } from "../../../../../redux/selectors/masterData/deliveryTerm";


class DeliveryTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryTerm/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/deliveryTerm/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryTerm/update/${id}`)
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
        this.props.deleteDeliveryTerm(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllDeliveryTerm()
    }

    render() {
        const { t, deliveryTerms, canChangeDeliveryTerms } = this.props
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
                    title={t('common.list') + " " + t('menu.deliveryTerm')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canChangeDeliveryTerms}
                />
                <ViewDeliveryTerm
                    datas={deliveryTerms}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                    isCanAction={canChangeDeliveryTerms}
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
            deliveryTerms: getDeliveryTerms(state),
            canChangeDeliveryTerms: getCanChangeDeliveryTerms(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllDeliveryTerm() {
                dispatch(loadAllDeliveryTerm());
            },
            deleteDeliveryTerm(id, action) {
                dispatch(deleteDeliveryTerm(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllDeliveryTerm()
        }
    })
)(DeliveryTermController);
