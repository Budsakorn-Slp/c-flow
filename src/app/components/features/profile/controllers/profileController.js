import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import Profile from '../views/profileView'
import { CORE_API_ENDPOINT, getAllCookies } from '../../../../../lib'
import { loadUserById, changeUserInfoById, changeUserImage } from '../../../../redux/actions/users'
import { loadAllSocial, updateSocialUser } from '../../../../redux/actions/social'
import { getUser, getUsers } from '../../../../redux/selectors/users'
import { getAllSocial } from '../../../../redux/selectors/social'
import { REQUEST_STATE } from '../../../../redux/types'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AuthManager from '../../../../business/authManager'
import { getUserImageCookie } from '../../../../../lib'
import { loadUsers } from '../../../../redux/actions/users'

class ProfileController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            userId: null,
            userImg: ''
        }
    }
    componentDidMount() {
        let user = getAllCookies()
        const userId = user.user_id
        this.setState({ userId: user.user_id })
        this.props.loadUserById(userId)
        this.props.loadAllSocial()
        this.props.loadUsers()
        let userImg = getUserImageCookie()
        this.setState({ userImg: userImg })
    }
    logout = () => {
        AuthManager.logout(window.location.replace('/login'))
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
    successUploadImage = (returnData) => {
        const { result, data } = returnData
        // const { userId } = this.state
        if (result && data) {
            // let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${userId}`
            // imageUrl && setUserImageCookie(imageUrl)
            window.location.reload()
        }
    }
    submitUpdateSocial = (body) => {
        this.props.updateSocialUser(body, this.onSuccessUpdateSocial)
    }
    onSuccessUpdateSocial = (returnData) => {
        const { result, data } = returnData
        if (result && data) {
            const { userId } = this.state
            this.props.loadUserById(userId)
        }
    }
    render() {
        const { userInfo, allSocial, allUser } = this.props
        const { userId } = this.state
        let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${userId}`
        if (REQUEST_STATE !== userInfo && allSocial !== REQUEST_STATE && allUser !== REQUEST_STATE) {
            return (
                <React.Fragment>
                    <Profile
                        userInfo={userInfo}
                        userId={userId}
                        submitUpdate={this.submitUpdate}
                        uploadProfile={this.uploadProfile}
                        submitUpdateSocial={this.submitUpdateSocial}
                        logout={this.logout}
                        allSocial={allSocial}
                        userImg={imageUrl}
                        allUser={allUser}
                    />
                </React.Fragment>
            )
        } else {
            return <React.Fragment></React.Fragment>
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            userInfo: getUser(state),
            allSocial: getAllSocial(state),
            allUser: getUsers(state)
        }),
        (dispatch) => ({
            loadUserById(id, action) {
                dispatch(loadUserById(null, action))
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
            loadUsers() {
                dispatch(loadUsers())
            }
        })
    ),
    lifecycle({})
)(ProfileController)
