import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFinanceTransportType from "../views/viewFinanceTransportType";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteFinanceTransportType, loadAllFinanceTransportType } from "../../../../../redux/actions/masterData/financeTransportTypeAPI";
import { getFinanceTransportTypes } from "../../../../../redux/selectors/masterData/financeTransportType";


class FinanceTransportTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeTransportType/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/financeTransportType/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/financeTransportType/update/${id}`)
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
        this.props.deleteFinanceTransportType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllFinanceTransportType()
    }

    render() {
        const { t, financeTransportTypes } = this.props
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
                />
                <ViewFinanceTransportType
                    datas={financeTransportTypes}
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
            financeTransportTypes: getFinanceTransportTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllFinanceTransportType() {
                dispatch(loadAllFinanceTransportType());
            },
            deleteFinanceTransportType(id, action) {
                dispatch(deleteFinanceTransportType(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllFinanceTransportType()
        }
    })
)(FinanceTransportTypeController);
