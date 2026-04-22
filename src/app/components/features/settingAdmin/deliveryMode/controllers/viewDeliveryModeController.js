/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormDeliveryMode from "../views/viewFormDeliveryMode";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getDeliveryMode } from "../../../../../redux/selectors/masterData/deliveryMode";
import { loadDeliveryModeById } from "../../../../../redux/actions/masterData/deliveryModeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewDeliveryModeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryMode/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/deliveryMode`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/deliveryMode/update/${id}`)
    }

    render() {
        const { t, deliveryMasterMode, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (deliveryMasterMode === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.deliveryMode')}

                    />
                    <ViewFormDeliveryMode
                        title={t('common.view') + " " + t('menu.deliveryMode')}
                        data={deliveryMasterMode}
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
            deliveryMasterMode: getDeliveryMode(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadDeliveryModeById() {
                dispatch(loadDeliveryModeById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadDeliveryModeById()
        }
    })
)(ViewDeliveryModeController);
