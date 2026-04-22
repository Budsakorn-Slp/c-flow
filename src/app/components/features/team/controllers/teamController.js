import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import TeamView from '../views/teamView'
import { loadUserById, changeUserInfoById, changeUserImage, loadTeam } from '../../../../redux/actions/users'
import { loadAllSocial, updateSocialUser } from '../../../../redux/actions/social'
import { getUser, getTeams } from '../../../../redux/selectors/users'
import { REQUEST_STATE } from '../../../../redux/types'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { getLanguage } from 'react-switch-lang'
import { getCompanyBranchs } from '../../../../redux/selectors/masterData/companyBranch'
import { loadAllCompanyBranch } from '../../../../redux/actions/masterData/companyBranchAPI'
class TeamController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            userId: null
        }
    }
    componentDidMount() {
        this.props.loadTeam()
        this.props.loadAllCompanyBranch()
        // let user = getAllCookies();
        // const userId = user.user_id;
        // this.setState({ userId: userId });
        // this.props.loadUserById(userId);
    }
    submitUpdate = (data) => {
        this.props.changeUserInfoById(data, this.successCallAPI)
    }
    successCallAPI = (returnData) => {
        const { result, data, errors } = returnData
        const { userId } = this.state
        if (result && data) {
            toast.success('Update Success', {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined
            })
            this.props.loadUserById(userId)
        } else {
            toast.error(errors[0].message, {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined
            })
        }
    }
    uploadProfile = (file) => {
        this.props.changeUserImage(file, this.successUploadImage)
    }
    submitUpdateSocial = (body) => {
        this.props.updateSocialUser(body)
    }
    onClickSelectTeam = (id) => {
        this.props.history.replace('/team/' + id)
    }
    render() {
        const { t, allTeams, companyBranchs } = this.props
        let isEnglish = getLanguage() === 'en'
        if (allTeams !== REQUEST_STATE && companyBranchs !== REQUEST_STATE) {
            return (
                <React.Fragment>
                    <TeamView allTeams={allTeams} companyBranchs={companyBranchs} onClickSelectTeam={this.onClickSelectTeam} isEnglish={isEnglish} />
                </React.Fragment>
            )
        } else {
            return (
                <React.Fragment>
                    <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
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
            userInfo: getUser(state),
            allTeams: getTeams(state),
            companyBranchs: getCompanyBranchs(state)
        }),
        (dispatch) => ({
            loadUserById(id, action) {
                dispatch(loadUserById(id, action))
            },
            changeUserInfoById(data, action) {
                dispatch(changeUserInfoById(data, action))
            },
            changeUserImage(file, action) {
                dispatch(changeUserImage(file, action))
            },
            updateSocialUser(body, action) {
                dispatch(updateSocialUser(body, action))
            },
            loadAllSocial() {
                dispatch(loadAllSocial())
            },
            loadTeam() {
                dispatch(loadTeam())
            },
            loadAllCompanyBranch() {
                dispatch(loadAllCompanyBranch())
            }
        })
    ),
    lifecycle({})
)(TeamController)
