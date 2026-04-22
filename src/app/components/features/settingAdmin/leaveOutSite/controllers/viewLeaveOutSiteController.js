import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormLeaveOutSite from "../views/viewFormLeaveOutSite";
import { loadOutSiteTypeById } from "../../../../../redux/actions/masterData/outSiteTypeAPI";
import { getHrLeaveOutSiteType } from "../../../../../redux/selectors/masterData/outSiteType";
import HeaderForm from "../../component/headerForm";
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

    backFn = () => {
        this.props.history.replace(`/adminSetting/leaveOutSite`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    render() {
        const { t, hrLeaveOutSiteType, isLoading } = this.props
        if (hrLeaveOutSiteType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.leaveOutSite')}

                    />
                    <ViewFormLeaveOutSite
                        title={t('common.view') + " " + t('menu.leaveOutSite')}
                        data={hrLeaveOutSiteType}
                        updateFn={this.updateFn}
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
            hrLeaveOutSiteType: getHrLeaveOutSiteType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadOutSiteTypeById() {
                dispatch(loadOutSiteTypeById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadOutSiteTypeById()
        }
    })
)(ViewLeaveOutSiteController);
