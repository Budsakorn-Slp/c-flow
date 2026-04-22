/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormCustomerGroup from "../views/viewFormCustomerGroup";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getCustomerGroup } from "../../../../../redux/selectors/masterData/customerGroup";
import { loadCustomerGroupById } from "../../../../../redux/actions/masterData/customerGroupAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewCustomerGroupController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/customerGroup/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/customerGroup`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/customerGroup/update/${id}`)
    }

    render() {
        const { t, masterCustomerGroup, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (masterCustomerGroup === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.customerGroup')}

                    />
                    <ViewFormCustomerGroup
                        title={t('common.view') + " " + t('menu.customerGroup')}
                        data={masterCustomerGroup}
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
            masterCustomerGroup: getCustomerGroup(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadCustomerGroupById() {
                dispatch(loadCustomerGroupById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCustomerGroupById()
        }
    })
)(ViewCustomerGroupController);
