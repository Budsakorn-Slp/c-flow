import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewPurchasePersonOption from "../views/viewPurchasePersonOption";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deletePurchasePersonOption, loadAllPurchasePersonOption } from "../../../../../redux/actions/masterData/purchasePersonOptionAPI";
import { getPurchasePersons } from "../../../../../redux/selectors/masterData/purchasePersonOption";


class PurchasePersonOptionController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/purchasePersonOption/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/purchasePersonOption/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/purchasePersonOption/update/${id}`)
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
        this.props.deletePurchasePersonOption(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllPurchasePersonOption()
    }

    render() {
        const { t, purchasePersons } = this.props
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
                    title={t('common.list') + " " + t('menu.purchasePersonOption')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewPurchasePersonOption
                    datas={purchasePersons}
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
            purchasePersons: getPurchasePersons(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllPurchasePersonOption() {
                dispatch((loadAllPurchasePersonOption()));
            },
            deletePurchasePersonOption(id, action) {
                dispatch(deletePurchasePersonOption(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllPurchasePersonOption()
        }
    })
)(PurchasePersonOptionController);
