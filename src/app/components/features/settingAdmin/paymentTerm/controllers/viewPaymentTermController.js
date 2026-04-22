/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormPaymentTerm from "../views/viewFormPaymentTerm";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getPaymentTerm } from "../../../../../redux/selectors/masterData/paymentTerm";
import { loadPaymentTermById } from "../../../../../redux/actions/masterData/paymentTermAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewPaymentTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/paymentTerm/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/paymentTerm`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/paymentTerm/update/${id}`)
    }

    render() {
        const { t, masterPaymentTerm, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (masterPaymentTerm === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.paymentTerm')}

                    />
                    <ViewFormPaymentTerm
                        title={t('common.view') + " " + t('menu.paymentTerm')}
                        data={masterPaymentTerm}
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
            masterPaymentTerm: getPaymentTerm(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadPaymentTermById() {
                dispatch(loadPaymentTermById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadPaymentTermById()
        }
    })
)(ViewPaymentTermController);
