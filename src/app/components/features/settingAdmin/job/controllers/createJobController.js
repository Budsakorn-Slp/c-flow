import React from 'react'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'
import { compose, lifecycle } from 'recompose'
import 'react-toastify/dist/ReactToastify.css'
import { translate } from 'react-switch-lang'
import ViewFormJob from '../views/viewFormJob'
import HeaderForm from "../../component/headerForm";
import { createJob } from "../../../../../redux/actions/job";

class CreateJobController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }
    backFn = () => {
        this.props.history.replace(`/adminSetting/job`)
    }

    submitData = (body) => {
        this.props.createJob(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/job/view/${res.data.id}`)
        }
    }
    render() {
        const { t } = this.props
        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.purchasePersonOption')}
                />
                <ViewFormJob
                    title={t('common.create') + " " + t('menu.job')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
                    onChangeEditor={this.submitData}

                />
                {/* <JobForm onClickBack={this.onClickBack} onClickSave={this.onClickSave} title={title} /> */}
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (
            (dispatch, { history, match: { params: { id } } }) => ({
                createJob(body, action) {
                    dispatch(createJob(body, action))
                }
            })
        ),
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateJobController)