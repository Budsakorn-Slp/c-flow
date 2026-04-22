import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormLeaveOutSite from "../views/viewFormLeaveOutSite";
import { createOutSiteType } from "../../../../../redux/actions/masterData/outSiteTypeAPI";
import HeaderForm from "../../component/headerForm";


class CreateLeaveOutSiteController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/leaveOutSite`)
    }

    submitData = (body) => {
        this.props.createOutSiteType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/leaveOutSite/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.leaveOutSite')}
                />
                <ViewFormLeaveOutSite
                    title={t('common.create') + " " + t('menu.leaveOutSite')}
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

            createOutSiteType(body, action) {
                dispatch(createOutSiteType(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateLeaveOutSiteController);
