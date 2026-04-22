import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormFinanceWithdrawType from "../views/viewFormFinanceWithdrawType";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getFinanceWithdrawType } from "../../../../../redux/selectors/masterData/financeWithdrawType";
import { loadFinanceWithdrawTypeById } from "../../../../../redux/actions/masterData/financeWithdrawTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewFinanceWithdrawTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeWithdrawType/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeWithdrawType`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceWithdrawType/update/${id}`)
    }

    render() {
        const { t, financeWithdrawType, isLoading } = this.props
        console.log(this.props)
        if (financeWithdrawType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.financeWithdrawType')}

                    />
                    <ViewFormFinanceWithdrawType
                        title={t('common.view') + " " + t('menu.financeWithdrawType')}
                        data={financeWithdrawType}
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
            financeWithdrawType: getFinanceWithdrawType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadFinanceWithdrawTypeById() {
                dispatch(loadFinanceWithdrawTypeById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadFinanceWithdrawTypeById()
        }
    })
)(ViewFinanceWithdrawTypeController);
