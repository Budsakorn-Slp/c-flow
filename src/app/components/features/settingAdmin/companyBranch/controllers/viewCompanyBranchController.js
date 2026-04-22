/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormCompanyBranch from "../views/viewFormCompanyBranch";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getCompanyBranch } from "../../../../../redux/selectors/masterData/companyBranch";
import { loadCompanyBranchById } from "../../../../../redux/actions/masterData/companyBranchAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewCompanyBranchController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/companyBranch/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/companyBranch`)
    }


    deleteFn = (id) => {
    }

    render() {
        const { t, companyBranch, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (companyBranch === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm />
                    <ViewFormCompanyBranch
                        title={t('common.view') + " " + t('menu.companyBranch')}
                        data={companyBranch}
                        backFn={this.backFn}
                        isView={true}
                        isOkrSettings={true}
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
            companyBranch: getCompanyBranch(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadCompanyBranchById() {
                dispatch(loadCompanyBranchById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCompanyBranchById()
        }
    })
)(ViewCompanyBranchController);
