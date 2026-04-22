import React from 'react';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { withRouter } from 'react-router-dom';
import { getLanguage, translate } from 'react-switch-lang';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { updateTeam, } from '../../../../../redux/actions/team';
import { loadTeamById } from '../../../../../redux/actions/users';
import { loadAllJob } from '../../../../../redux/actions/job';
import { getJobs } from '../../../../../redux/selectors/job';
import { loadUsers } from '../../../../../redux/actions/users';
import { getTeam, getUsers } from '../../../../../redux/selectors/users';
import { makeSelectUserIdOption } from '../../../../../share/constant';
import ViewFormTeam from '../views/viewFormTeam';

class UpdateTeamController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {}
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/team/view/${id}`)
    }

    updateFn = (body) => {
        this.props.updateTeam(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/team/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/team`)
    }

    render() {
        const { t, team, isLoading, allUser, match: { params: { id } } } = this.props
        const langEn = getLanguage() === "en"
        console.log("this.props", this.props)
        if (team === REQUEST_STATE || isLoading || (team && team.id !== id)) {
            this.props.loadTeamById()
            return <React.Fragment />
        } else {
            const usersMasterOptions = Array.isArray(allUser) && allUser.length > 0 ? makeSelectUserIdOption(allUser, langEn) : []
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.purchasePersonOption')}
                    />
                    <ViewFormTeam
                        title={t('common.update') + " " + t('menu.team')}
                        data={team}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
                        userMasterOptions={usersMasterOptions}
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
            team: getTeam(state),
            jobs: getJobs(state),
            allUser: getUsers(state),
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllUser(action) {
                dispatch(loadUsers(action))
            },
            loadAllJob(action) {
                dispatch(loadAllJob(action))
            },
            loadTeamById(action) {
                dispatch(loadTeamById(id, action))
            },
            updateTeam(body, action) {
                dispatch(updateTeam(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            const { loadTeamById
                , loadAllUser, allUser
                , loadAllJob, jobs
            } = this.props
            loadTeamById()
            if (allUser === REQUEST_STATE && !Array.isArray(allUser) && allUser.length === 0) {
                loadAllUser()
            }
            if (jobs === REQUEST_STATE && !Array.isArray(jobs) && jobs.length === 0) {
                loadAllJob()
            }
        }
    })
)(UpdateTeamController);
