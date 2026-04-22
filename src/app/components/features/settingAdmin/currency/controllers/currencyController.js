import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewCurrency from "../views/viewCurrency";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteCurrency, loadAllCurrency } from "../../../../../redux/actions/masterData/currencyAPI";
import { getCurrencys, getCanChangeCurrencys } from "../../../../../redux/selectors/masterData/currency";


class CurrencyController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/currency/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/currency/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/currency/update/${id}`)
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
        this.props.deleteCurrency(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllCurrency()
    }

    render() {
        const { t, currencys, canChangeCurrencys } = this.props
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
                    title={t('common.list') + " " + t('menu.currency')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canChangeCurrencys}
                />
                <ViewCurrency
                    datas={currencys}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                    isCanAction={canChangeCurrencys}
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
            currencys: getCurrencys(state),
            canChangeCurrencys:getCanChangeCurrencys(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllCurrency() {
                dispatch(loadAllCurrency());
            },
            deleteCurrency(id, action) {
                dispatch(deleteCurrency(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllCurrency()
        }
    })
)(CurrencyController);
