import React from 'react';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { withRouter } from 'react-router-dom';
import { getLanguage, translate } from 'react-switch-lang';
import UserForm from '../views/userForm';
import { genderOption, makeSelectIdOption, makeSelectUserIdOption } from '../../../../../share/constant';
import { changeUserInfoById, loadUserById } from '../../../../../redux/actions/users';
import { getUser } from '../../../../../redux/selectors/users';
import { REQUEST_STATE } from '../../../../../redux/types';
import { loadTeam, loadUsers } from '../../../../../redux/actions/users';
import { getTeams, getUsers } from '../../../../../redux/selectors/users';
import { loadAllJob } from '../../../../../redux/actions/job';
import { getJobs } from '../../../../../redux/selectors/job';
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI';


class UpdateUserController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
        }
    }

    backToPageUser = () => {
        this.props.history.replace(`/adminSetting/user`)
    }

    onClickSubmit = (body) => {
        // console.log("submitData", body)
        this.props.updateUser(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/user/view/${res.data.id}`)
        }
    }

    render() {
        const { t, user, allTeams, jobsList, userList, match: { params: { id } } } = this.props;
        const langEn = getLanguage() === "en"
        console.log("this.props", this.props)
        if (user === REQUEST_STATE || id !== user.id) {
            return <React.Fragment />
        } else {

            const allTeamsOptions = Array.isArray(allTeams) && allTeams.length > 0 ? makeSelectIdOption(allTeams, langEn) : []
            const jobsListOptions = Array.isArray(jobsList) && jobsList.length > 0 ? makeSelectIdOption(jobsList, langEn) : []
            const userOptions = Array.isArray(userList) && userList.length > 0 ? makeSelectUserIdOption(userList, langEn) : []

            return (
                <React.Fragment>
                    <UserForm
                        title={t('common.update') + " " + t('menu.user')}
                        teamOptions={allTeamsOptions}
                        jobOptions={jobsListOptions}
                        userOptions={userOptions}
                        data={user}
                        genderOption={genderOption(t)}
                        backToPageUser={this.backToPageUser}
                        onSubmitUser={this.onClickSubmit}
                        isUpdate={true}
                    />
                </React.Fragment>
            );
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
            loadUser(action) {
                dispatch(loadUserById(id, action))
            },
            updateUser(body, action) {
                dispatch(changeUserInfoById(body, action, id))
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
            const { loadUser, loadTeam, loadAllJob, loadUsers } = this.props
            loadUser()
            loadTeam();
            loadAllJob();
            loadUsers();
        }
    })
)(UpdateUserController);
