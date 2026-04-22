import React from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { compose, lifecycle } from 'recompose';
import 'react-toastify/dist/ReactToastify.css';
import { getLanguage, translate } from 'react-switch-lang';
import UserForm from '../views/userForm';
import { loadTeam, adminCreateUser, loadUsers } from '../../../../../redux/actions/users';
import { getTeams, getUsers } from '../../../../../redux/selectors/users';
import { loadAllJob } from '../../../../../redux/actions/job';
import { getJobs } from '../../../../../redux/selectors/job';
import { REQUEST_STATE } from '../../../../../redux/types';
import { genderOption, makeSelectIdOption, makeSelectUserIdOption } from '../../../../../share/constant';
class CreateUserController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }
    backToPageUser = () => {
        this.props.history.replace('/adminSetting/user');
    };
    onSubmitUser = (body, type) => {
        this.props.adminCreateUser(body, this.successCallApi);
    };
    successCallApi = (returnData) => {
        const { data, result } = returnData;
        if (data && result) {
            this.props.history.replace('/adminSetting/user');
        }
    };
    render() {
        const { t, allTeams, jobsList, userList } = this.props;
        const langEn = getLanguage() === "en"
        console.log("this.props", this.props)
        if (allTeams !== REQUEST_STATE || jobsList !== REQUEST_STATE || userList !== REQUEST_STATE) {
            const allTeamsOptions = Array.isArray(allTeams) && allTeams.length > 0 ? makeSelectIdOption(allTeams, langEn) : []
            const jobsListOptions = Array.isArray(jobsList) && jobsList.length > 0 ? makeSelectIdOption(jobsList, langEn) : []
            const userOptions = Array.isArray(userList) && userList.length > 0 ? makeSelectUserIdOption(userList, langEn) : []
            return (
                <React.Fragment>
                    <div>
                        <div className="!p-5">
                            <UserForm
                                onSubmitUser={this.onSubmitUser}
                                title={t('common.create') + " " + t('menu.user')}
                                teamOptions={allTeamsOptions}
                                jobOptions={jobsListOptions}
                                userOptions={userOptions}
                                backToPageUser={this.backToPageUser}
                                genderOption={genderOption(t)}
                            />
                        </div>
                    </div>
                </React.Fragment>
            );
        } else {
            return <React.Fragment></React.Fragment>;
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            allTeams: getTeams(state),
            jobsList: getJobs(state),
            userList: getUsers(state)
        }),
        (dispatch) => ({
            loadTeam() {
                dispatch(loadTeam());
            },
            loadAllJob() {
                dispatch(loadAllJob());
            },
            adminCreateUser(body, action) {
                dispatch(adminCreateUser(body, action));
            },
            loadUsers() {
                dispatch(loadUsers());
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadTeam();
            this.props.loadAllJob();
            this.props.loadUsers();
        }
    })
)(CreateUserController);
