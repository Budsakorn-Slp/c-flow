/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormPurpose from "../views/viewFormPurpose";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getPurpose } from "../../../../../redux/selectors/masterData/purpose";
import { loadPurposeById } from "../../../../../redux/actions/masterData/purposeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewpurposeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/purpose/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/purpose`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/purpose/update/${id}`)
    }

    render() {
        const { t, purpose, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (purpose === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.purpose')}

                    />
                    <ViewFormPurpose
                        title={t('common.view') + " " + t('menu.purpose')}
                        data={purpose}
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
            purpose: getPurpose(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadPurposeById() {
                dispatch(loadPurposeById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadPurposeById()
        }
    })
)(ViewpurposeController);
