import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import 'react-toastify/dist/ReactToastify.css'
import { loadTeam } from '../../../../../redux/actions/users'
import { getTeams } from '../../../../../redux/selectors/users'
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import ViewTeam from "../views/viewTeam";
import { getJobs } from '../../../../../redux/selectors/job'
import { loadAllJob } from '../../../../../redux/actions/job'
import { REQUEST_STATE } from '../../../../../redux/types'

class TeamController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/team/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/team/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/team/update/${id}`)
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
        this.props.deleteTeam(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllTeam()
    }

    updateImageFn = (id) => {
        this.props.history.replace(`/adminSetting/team/updateLogoBanner/${id}`)
    }

    render() {
        const { t, allTeams, jobs } = this.props
        const { isOpenConfirmModal } = this.state
        if (jobs === REQUEST_STATE) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <ModalConfirmRemove
                        isOpenConfirmModal={isOpenConfirmModal}
                        close={this.backAction}
                        backFn={this.backAction}
                        remove={this.removeAction}
                    />
                    <HeaderForm
                        title={t('common.list') + " " + t('menu.team')}
                        actionFn={this.crateFn}
                        buttonTitle={t('common.create')}
                        isShowButton={true}
                    />
                    <ViewTeam
                        datas={allTeams}
                        viewFn={this.viewFn}
                        updateFn={this.updateFn}
                        deleteFn={this.deleteFn}
                        updateImageFn={this.updateImageFn}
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
            allTeams: getTeams(state),
            jobs: getJobs(state)
        }),
        (dispatch) => ({
            loadTeam() {
                dispatch(loadTeam())
            },
            loadAllJob(action) {
                dispatch(loadAllJob(action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadTeam()
            this.props.loadAllJob()
        }
    })
)(TeamController)
