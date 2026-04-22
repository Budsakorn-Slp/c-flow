import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getJob } from "../../../../../redux/selectors/job";
import ViewFormJob from "../views/viewFormJob";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";
import { updateJob, loadJobById } from "../../../../../redux/actions/job";


class UpdatePurchasePersonOptionController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/job/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/job/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateJob(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/job/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/job`)
    }
    


    render() {
        const { t, job, isLoading } = this.props
        if (job === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm/>
                    <ViewFormJob
                        title={t('common.update') + " " + t('menu.job')}
                        data={job}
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
            job: getJob(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadJobById() {
                dispatch(loadJobById(id))
            },
            updateJob(body, action) {
                dispatch(updateJob(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadJobById()
        }
    })
)(UpdatePurchasePersonOptionController);
