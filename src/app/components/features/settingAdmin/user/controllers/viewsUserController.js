import React from 'react'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { withRouter } from 'react-router-dom'
import { getLanguage, translate } from 'react-switch-lang'
import UserForm from '../views/userForm'
import { loadTeam, loadUsers, loadUserById } from '../../../../../redux/actions/users';
import { getTeams, getUsers, getUser } from '../../../../../redux/selectors/users';
import { genderOption, makeSelectIdOption, makeSelectUserIdOption } from '../../../../../share/constant'
import { REQUEST_STATE } from '../../../../../redux/types'
import { loadAllJob } from '../../../../../redux/actions/job'
import { getJobs } from '../../../../../redux/selectors/job'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
class ViewSocialController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backToPageUser = () => {
        this.props.history.replace(`/adminSetting/user`)
    }

    render() {
        const { t, user, allTeams, jobsList, userList, match: { params: { id } } } = this.props;
        // const { data } = this.state
        console.log('data', user)
        const langEn = getLanguage() === "en"
        if (user === REQUEST_STATE || id !== user.id) {
            return <React.Fragment />
        } else {
            const allTeamsOptions = Array.isArray(allTeams) && allTeams.length > 0 ? makeSelectIdOption(allTeams, langEn) : []
            const jobsListOptions = Array.isArray(jobsList) && jobsList.length > 0 ? makeSelectIdOption(jobsList, langEn) : []
            const userOptions = Array.isArray(userList) && userList.length > 0 ? makeSelectUserIdOption(userList, langEn) : []

            return (
                <React.Fragment>
                    <UserForm
                        title={t('common.view') + " " + t('menu.user')}
                        data={user}
                        teamOptions={allTeamsOptions}
                        jobOptions={jobsListOptions}
                        userOptions={userOptions}
                        genderOption={genderOption(t)}
                        backToPageUser={this.backToPageUser}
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
            user: getUser(state),
            allTeams: getTeams(state),
            jobsList: getJobs(state),
            userList: getUsers(state),
            isLoading: getLoading(state)
        }),
        (
            dispatch,
            {
                history,
                match: {
                    params: { id }
                }
            }
        ) => ({
            loadUser(body, action) {
                dispatch(loadUserById(id, body, action))
            },
            loadTeam() {
                dispatch(loadTeam());
            },
            loadAllJob() {
                dispatch(loadAllJob());
            },
            loadUsers() {
                dispatch(loadUsers());
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            const { loadUser, loadTeam,
                loadAllJob,
                loadUsers } = this.props
            loadUser()
            loadTeam();
            loadAllJob();
            loadUsers();
        }
    })
)(ViewSocialController)
