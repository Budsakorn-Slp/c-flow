import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import VieweFinanceCustomerEntertainType from "../views/viewFinanceCustomerEntertainType";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteFinanceCustomerEntertainType, loadAllFinanceCustomerEntertainType } from "../../../../../redux/actions/masterData/financeCustomerEntertainTypeAPI";
import { getFinanceCustomerEntertainTypes } from "../../../../../redux/selectors/masterData/financeCustomerEntertainType";


class FinanceCustomerEntertainTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType/update/${id}`)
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
        this.props.deleteFinanceCustomerEntertainType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllFinanceCustomerEntertainType()
    }

    render() {
        const { t, financeCustomerEntertainTypes } = this.props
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
                    title={t('common.list') + " " + t('menu.financeCustomerEntertainType')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <VieweFinanceCustomerEntertainType
                    datas={financeCustomerEntertainTypes}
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
            financeCustomerEntertainTypes: getFinanceCustomerEntertainTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllFinanceCustomerEntertainType() {
                dispatch(loadAllFinanceCustomerEntertainType());
            },
            deleteFinanceCustomerEntertainType(id, action) {
                dispatch(deleteFinanceCustomerEntertainType(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllFinanceCustomerEntertainType()
        }
    })
)(FinanceCustomerEntertainTypeController);
