import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormFinanceWithdrawType from "../views/viewFormFinanceWithdrawType";
import HeaderForm from "../../component/headerForm";
import { createFinanceWithdrawType } from "../../../../../redux/actions/masterData/financeWithdrawTypeAPI";


class CreateFinanceWithdrawTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeWithdrawType`)
    }

    submitData = (body) => {
        this.props.createFinanceWithdrawType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/financeWithdrawType/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeWithdrawType')}
                />
                <ViewFormFinanceWithdrawType
                    title={t('common.create') + " " + t('menu.financeWithdrawType')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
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
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },

            createFinanceWithdrawType(body, action) {
                dispatch(createFinanceWithdrawType(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateFinanceWithdrawTypeController);
