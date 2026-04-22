import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormLeaveOutSite from "../views/viewFormLeaveOutSite";
import { loadOutSiteTypeById, updateOutSiteType } from "../../../../../redux/actions/masterData/outSiteTypeAPI";
import { getHrLeaveOutSiteType } from "../../../../../redux/selectors/masterData/outSiteType";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewLeaveOutSiteController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/leaveOutSite/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateOutSiteType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/leaveOutSite/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/leaveOutSite`)
    }

    render() {
        const { t, hrLeaveOutSiteType, isLoading } = this.props
        if (hrLeaveOutSiteType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    {/* <HeaderForm
                    /> */}
                    <ViewFormLeaveOutSite
                        title={t('common.update') + " " + t('menu.leaveOutSite')}
                        data={hrLeaveOutSiteType}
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
            hrLeaveOutSiteType: getHrLeaveOutSiteType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadOutSiteTypeById() {
                dispatch(loadOutSiteTypeById(id))
            },
            updateOutSiteType(body, action) {
                dispatch(updateOutSiteType(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadOutSiteTypeById()
        }
    })
)(ViewLeaveOutSiteController);
