/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormCurrency from "../views/viewFormCurrency";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getCurrency } from "../../../../../redux/selectors/masterData/currency";
import { loadCurrencyById } from "../../../../../redux/actions/masterData/currencyAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewCurrencyController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/currency/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/currency`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/currency/update/${id}`)
    }

    render() {
        const { t, masterCurrency, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (masterCurrency === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.currency')}

                    />
                    <ViewFormCurrency
                        title={t('common.view') + " " + t('menu.currency')}
                        data={masterCurrency}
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
            masterCurrency: getCurrency(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadCurrencyById() {
                dispatch(loadCurrencyById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCurrencyById()
        }
    })
)(ViewCurrencyController);
