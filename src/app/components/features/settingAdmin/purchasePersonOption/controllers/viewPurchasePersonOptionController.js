import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormPurchasePersonOption from "../views/viewFormPurchasePersonOption";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getPurchasePerson } from "../../../../../redux/selectors/masterData/purchasePersonOption";
import { loadPurchasePersonOptionById } from "../../../../../redux/actions/masterData/purchasePersonOptionAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewPurchasePersonOptionController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/purchasePersonOption/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/purchasePersonOption`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/PurchasePersonOption/update/${id}`)
    }

    render() {
        const { t, purchasePerson, isLoading } = this.props
        console.log(this.props)
        if (purchasePerson === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.purchasePersonOption')}

                    />
                    <ViewFormPurchasePersonOption
                        title={t('common.view') + " " + t('menu.purchasePersonOption')}
                        data={purchasePerson}
                        backFn={this.backFn}
                        isView={true}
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
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadPurchasePersonOptionById()
        }
    })
)(ViewPurchasePersonOptionController);
