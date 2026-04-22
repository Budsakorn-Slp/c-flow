import React from 'react'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { withRouter } from 'react-router-dom'
import { getLanguage, translate } from 'react-switch-lang'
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


class ViewTeamController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/team/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/team`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceWithdrawType/update/${id}`)
    }
    render() {
        const { t, team, isLoading, allUser, match: { params: { id } } } = this.props
        const langEn = getLanguage() === "en"

        if (team === REQUEST_STATE || isLoading || (team && team.id !== id)) {
            return <React.Fragment />
        } else {
            const usersMasterOptions = Array.isArray(allUser) && allUser.length > 0 ? makeSelectUserIdOption(allUser, langEn) : []

            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.purchasePersonOption')}
                    />
                    <ViewFormTeam
                        title={t('common.view') + " " + t('menu.team')}
                        data={team}
                        backFn={this.backFn}
                        isView={true}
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
            if (allUser === REQUEST_STATE) {
                loadAllUser()
            }
            if (jobs === REQUEST_STATE) {
                loadAllJob()
            }
        }
    })
)(ViewTeamController);
