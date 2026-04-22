import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import 'react-toastify/dist/ReactToastify.css'
import ViewJob from "../views/viewJob";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { loadAllJob } from '../../../../../redux/actions/job'
import { getJobs } from '../../../../../redux/selectors/job'

class JobController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/job/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/job/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/job/update/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: "" })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteJob(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllJob()
    }
    // onReceiveDataButton = (data) => {
    //     this.setState({ dataReceive: data })
    // }
    render() {
        const { t, jobsList } = this.props
        const { isOpenConfirmModal } = this.state
        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + " " + t('menu.job')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewJob
                    datas={jobsList}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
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
            jobsList: getJobs(state)
        }),
        (dispatch) => ({
            loadAllJob() {
                dispatch(loadAllJob())
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllJob()
        }
    })
)(JobController)
