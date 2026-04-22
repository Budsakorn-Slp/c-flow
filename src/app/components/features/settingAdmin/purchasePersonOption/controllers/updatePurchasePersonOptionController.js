import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getPurchasePerson } from "../../../../../redux/selectors/masterData/purchasePersonOption";
import { loadPurchasePersonOptionById, updatePurchasePersonOption } from "../../../../../redux/actions/masterData/purchasePersonOptionAPI";
import ViewFormPurchasePersonOption from "../views/viewFormPurchasePersonOption";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class UpdatePurchasePersonOptionController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/purchasePersonOption/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/purchasePersonOption/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updatePurchasePersonOption(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/purchasePersonOption/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/purchasePersonOption`)
    }

    render() {
        const { t, purchasePerson, isLoading } = this.props
        if (purchasePerson === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.purchasePersonOption')}
                    />
                    <ViewFormPurchasePersonOption
                        title={t('common.update') + " " + t('menu.purchasePersonOption')}
                        data={purchasePerson}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
                    />
                </React.Fragment>
            )
        }

    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            purchasePerson: getPurchasePerson(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadPurchasePersonOptionById() {
                dispatch(loadPurchasePersonOptionById(id))
            },
            updatePurchasePersonOption(body, action) {
                dispatch(updatePurchasePersonOption(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadPurchasePersonOptionById()
        }
    })
)(UpdatePurchasePersonOptionController);
