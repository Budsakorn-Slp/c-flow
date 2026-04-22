import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormFinanceCustomerEntertainType from "../views/viewFormFinanceCustomerEntertainType";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getFinanceCustomerEntertainType } from "../../../../../redux/selectors/masterData/financeCustomerEntertainType";
import { loadFinanceCustomerEntertainTypeById } from "../../../../../redux/actions/masterData/financeCustomerEntertainTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewFinanceCustomerEntertainTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceCustomerEntertainType/update/${id}`)
    }

    render() {
        const { t, financeCustomerEntertainType, isLoading } = this.props
        console.log(this.props)
        if (financeCustomerEntertainType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.financeCustomerEntertainType')}

                    />
                    <ViewFormFinanceCustomerEntertainType
                        title={t('common.view') + " " + t('menu.financeCustomerEntertainType')}
                        data={financeCustomerEntertainType}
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
            financeCustomerEntertainType: getFinanceCustomerEntertainType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadFinanceCustomerEntertainTypeById() {
                dispatch(loadFinanceCustomerEntertainTypeById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadFinanceCustomerEntertainTypeById()
        }
    })
)(ViewFinanceCustomerEntertainTypeController);
