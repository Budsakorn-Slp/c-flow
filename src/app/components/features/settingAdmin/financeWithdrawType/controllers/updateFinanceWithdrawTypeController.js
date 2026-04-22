import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getFinanceWithdrawType } from "../../../../../redux/selectors/masterData/financeWithdrawType";
import { loadFinanceWithdrawTypeById, updateFinanceWithdrawType } from "../../../../../redux/actions/masterData/financeWithdrawTypeAPI";
import ViewFormFinanceWithdrawType from "../views/viewFormFinanceWithdrawType";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class UpdateFinanceWithdrawTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeWithdrawType/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/financeWithdrawType/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateFinanceWithdrawType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/financeWithdrawType/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeWithdrawType`)
    }

    render() {
        const { t, financeWithdrawType, isLoading } = this.props
        if (financeWithdrawType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.financeWithdrawType')}
                    />
                    <ViewFormFinanceWithdrawType
                        title={t('common.update') + " " + t('menu.financeWithdrawType')}
                        data={financeWithdrawType}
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
            financeWithdrawType: getFinanceWithdrawType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadFinanceWithdrawTypeById() {
                dispatch(loadFinanceWithdrawTypeById(id))
            },
            updateFinanceWithdrawType(body, action) {
                dispatch(updateFinanceWithdrawType(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadFinanceWithdrawTypeById()
        }
    })
)(UpdateFinanceWithdrawTypeController);
