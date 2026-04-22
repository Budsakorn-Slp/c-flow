import React from 'react';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { withRouter } from 'react-router-dom';
import { getLanguage, translate } from 'react-switch-lang';
import ViewFormTeam from '../views/viewFormTeam';
import { adminCreateTeam } from '../../../../../redux/actions/team';
import HeaderForm from "../../component/headerForm";
import { loadAllJob } from '../../../../../redux/actions/job';
import { getJobs } from '../../../../../redux/selectors/job';
import { REQUEST_STATE } from '../../../../../redux/types';
import { loadUsers } from '../../../../../redux/actions/users';
import { getUsers } from '../../../../../redux/selectors/users';
import { makeSelectUserIdOption } from '../../../../../share/constant';

class CreateTeamController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/team`)
    }

    submitData = (body) => {
        this.props.adminCreateTeam(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/team/view/${res.data.id}`)
        }
    }

    render() {
        const { t, jobs, allUser, loadAllJob } = this.props
        console.log("team", this.props)
        const langEn = getLanguage() === "en"
        if (jobs === REQUEST_STATE) {
            loadAllJob()
        }
        if (allUser === REQUEST_STATE || jobs === REQUEST_STATE) {
            return <React.Fragment />
        } else {
            const usersMasterOptions = Array.isArray(allUser) && allUser.length > 0 ? makeSelectUserIdOption(allUser, langEn) : []
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.create') + " " + t('menu.financeWithdrawType')}
                    />
                    <ViewFormTeam
                        title={t('common.create') + " " + t('menu.team')}
                        submitData={this.submitData}
                        backFn={this.backFn}
                        isCreate={true}
                        userMasterOptions={usersMasterOptions}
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
            jobs: getJobs(state),
            allUser: getUsers(state)
        }),
        (dispatch) => ({
            adminCreateTeam(body, action) {
                dispatch(adminCreateTeam(body, action));
            },
            loadAllUser(action) {
                dispatch(loadUsers(action))
            },
            loadAllJob(action) {
                dispatch(loadAllJob(action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllUser()
        }
    })
)(CreateTeamController);
