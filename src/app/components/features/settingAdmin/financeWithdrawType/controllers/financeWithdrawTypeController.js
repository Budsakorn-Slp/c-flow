import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFinanceWithdrawType from "../views/viewFinanceWithdrawType";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteFinanceWithdrawType, loadAllFinanceWithdrawType } from "../../../../../redux/actions/masterData/financeWithdrawTypeAPI";
import { getFinanceWithdrawTypes } from "../../../../../redux/selectors/masterData/financeWithdrawType";


class FinanceWithdrawController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeWithdrawType/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/financeWithdrawType/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/financeWithdrawType/update/${id}`)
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
        this.props.deleteFinanceWithdrawType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllFinanceWithdrawType()
    }

    render() {
        const { t, financeWithdrawTypes } = this.props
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
                    title={t('common.list') + " " + t('menu.financeWithdrawType')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewFinanceWithdrawType
                    datas={financeWithdrawTypes}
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
            financeWithdrawTypes: getFinanceWithdrawTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllFinanceWithdrawType() {
                dispatch((loadAllFinanceWithdrawType()));
            },
            deleteFinanceWithdrawType(id, action) {
                dispatch(deleteFinanceWithdrawType(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllFinanceWithdrawType()
        }
    })
)(FinanceWithdrawController);
