/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormDeliveryTerm from "../views/viewFormDeliveryTerm";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getDeliveryTerm } from "../../../../../redux/selectors/masterData/deliveryTerm";
import { loadDeliveryTermById } from "../../../../../redux/actions/masterData/deliveryTermAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewDeliveryTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryTerm/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/deliveryTerm`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/deliveryTerm/update/${id}`)
    }

    render() {
        const { t, deliveryMasterTerm, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (deliveryMasterTerm === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.deliveryTerm')}

                    />
                    <ViewFormDeliveryTerm
                        title={t('common.view') + " " + t('menu.deliveryTerm')}
                        data={deliveryMasterTerm}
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
            deliveryMasterTerm: getDeliveryTerm(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadDeliveryTermById() {
                dispatch(loadDeliveryTermById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadDeliveryTermById()
        }
    })
)(ViewDeliveryTermController);
