import React from 'react'
import { translate } from 'react-switch-lang'
import { withRouter } from 'react-router-dom'
import FormLogin from '../views/loginBackendViews'
import AuthService from '../../../../services/auth.service'
import GraphService from '../../../../services/graph.service'
import AuthManager from '../../../../business/authManager'
import VerifyService from '../../../../services/loginAPI'
import { getUrlIncoming } from '../../../../../lib'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { getLanguage, setLanguage } from 'react-switch-lang'
import { checkArrayAlready } from '../../../../constant'
class loginBackendController extends React.Component {
    constructor(props) {
        super(props)
        this.authService = new AuthService()
        this.graphService = new GraphService()
        this.VerifyService = new VerifyService()
        this.state = {
            user: null,
            userInfo: null,
            apiCallFailed: false,
            apiCallLocalFailed: false,
            loginFailed: false,
            userImage: null,
            isLoad: false,
            urlIncoming: getUrlIncoming(),
            firstLoginTime: false,
            userData: {},
            isSelectDataArea: false,
            dataAreaList: []
        }
    }
    onSelectDataArea = (data) => {
        if (checkArrayAlready(data.axDataAreaIds)) {
            this.setState({ dataAreaList: data.axDataAreaIds }, () => {
                this.setState({ isSelectDataArea: true })
            })
        } else {
            AuthManager.setCookie(data)
            window.location.replace('/home')
        }
    }
    callVerifyAPI = (email, password) => {
        let body = {
            email: email,
            password: password
        }
        this.setState({ apiCallLocalFailed: false })
        this.VerifyService.verify(body).then((tokenData) => {
            const { result, data, errors } = tokenData
            // window.location.replace('/');
            if (result && data) {
                if (data) {
                    if (data.isFirstTimeLogin) {
                        this.setState({ firstLoginTime: data.isFirstTimeLogin })
                    } else {
                        let userData = data
                        this.setState({ userData: userData }, () => {
                            this.onSelectDataArea(userData)
                        })
                        // console.log('userData', userData)
                        // let img = `${CORE_API_ENDPOINT}/image/myprofile/${data.user.id}`
                        // userData.user.imageUrl = img
                        // userData.user.imageUrl && AuthManager.setCookie(userData)
                        // window.location.replace('/home')
                    }
                } else {
                    AuthManager.setCookie(data)
                    window.location.replace('/home')
                }
                // urlIncoming ? window.location.replace(urlIncoming) : window.location.replace('/');
            } else {
                this.setState({
                    apiCallLocalFailed: true,
                    isLoad: false
                })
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
        })
    }
    callNewPasswordVerify = (email, password, newPassword) => {
        let body = {
            email: email,
            password: password,
            newPassword: newPassword
        }
        this.setState({ apiCallLocalFailed: false })
        this.VerifyService.newPassword(body).then((tokenData) => {
            const { result, data, errors } = tokenData
            // window.location.replace('/');
            if (result && data) {
                if (data.data) {
                    this.setState({ userData: data.data }, () => {
                        this.onSelectDataArea(data.data)
                    })
                } else {
                    this.setState({ userData: data }, () => {
                        this.onSelectDataArea(data)
                    })
                }
                window.location.replace('/home')
                // urlIncoming ? window.location.replace(urlIncoming) : window.location.replace('/');
            } else {
                this.setState({
                    apiCallLocalFailed: true,
                    isLoad: false
                })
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
        })
    }
    callAPI = () => {
        this.setState({ apiCallFailed: false })
        this.authService.getToken().then(
            (token) => {
                this.graphService.getUserInfo(token).then(
                    (data) => {
                        this.setState({
                            userInfo: data
                        })

                        let body = {
                            displayName: data.displayName,
                            givenName: data.givenName,
                            id: data.id,
                            email: data.mail,
                            surname: data.surname,
                            userPrincipalName: data.userPrincipalName
                        }

                        this.VerifyService.verifyO365(body).then((tokenData) => {
                            const { result, data } = tokenData
                            if (result) {
                                // AuthManager.setCookie(data.data)
                                if (data.data) {
                                    // AuthManager.setCookie(data.data)
                                    this.setState({ userData: data.data }, () => {
                                        this.onSelectDataArea(data.data)
                                    })
                                } else {
                                    // AuthManager.setCookie(data)
                                    this.setState({ userData: data }, () => {
                                        this.onSelectDataArea(data)
                                    })
                                }
                                AuthManager.setO365TokenCookie(token)
                                // urlIncoming
                                //   ? window.location.replace(urlIncoming)
                                //   : window.location.replace("/")
                                // window.location.replace('/home')
                            }
                        })
                    },
                    (error) => {
                        console.error(error)
                        this.setState({
                            apiCallFailed: true,
                            isLoad: false
                        })
                    }
                )
            },
            (error) => {
                console.error(error)
                this.setState({
                    apiCallFailed: true
                })
            }
        )
    }
    login = () => {
        this.setState({ loginFailed: false, isLoad: true })
        try {
            this.authService.login().then(
                (user) => {
                    console.log('user', user)
                    if (user) {
                        this.setState(
                            {
                                user: user
                            },
                            this.callAPI
                        )
                    } else {
                        this.setState({
                            loginFailed: true,
                            isLoad: false
                        })
                        toast.error('Error', {
                            position: 'top-right',
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined
                        })
                    }
                },
                () => {
                    this.setState({
                        loginFailed: true,
                        isLoad: false
                    })
                }
            )
        } catch (error) {
            console.error(error)
        }
    }

    logout = () => {
        this.authService.logout()
    }
    logino365 = () => {
        this.setState({ loginFailed: false, isLoad: true })
        try {
            this.authService.login().then(
                (user) => {
                    if (user) {
                        this.setState(
                            {
                                user: user
                            },
                            this.callAPI
                        )
                    } else {
                        this.setState({
                            loginFailed: true,
                            isLoad: false
                        })
                    }
                },
                () => {
                    this.setState({
                        loginFailed: true,
                        isLoad: false
                    })
                }
            )
        } catch (error) {
            console.error(error)
        }
    }
    forgotPassword = () => {
        this.props.history.replace('/forgotPassword')
    }
    onClickBack = () => {
        this.setState({ dataAreaList: {}, isSelectDataArea: false })
    }
    selectDataArea = (area) => {
        try {
            const { userData } = this.state
            let data = userData
            data.dataArea = area
            AuthManager.setCookie(data)
            window.location.replace('/home')
        } catch (error) {
            window.location.replace('/login')
        }
    }
    switchLang = (lang) => {
        switch (lang) {
            case 'en':
                setLanguage('en')
                break
            case 'th':
                setLanguage('th')
                break
            default:
                break
        }
    }
    render() {
        // console.log("what", this.state);
        const { firstLoginTime, isSelectDataArea, dataAreaList } = this.state
        let lang = getLanguage()
        let isEngLang = lang === 'en' ? true : false
        return (
            <React.Fragment>
                <FormLogin
                    callVerifyAPI={this.callVerifyAPI}
                    forgotPassword={this.forgotPassword}
                    login={this.login}
                    logino365={this.logino365}
                    isFirstLoginTime={firstLoginTime}
                    callNewPasswordVerify={this.callNewPasswordVerify}
                    isEngLang={isEngLang}
                    isSelectDataArea={isSelectDataArea}
                    dataAreaList={dataAreaList}
                    switchLang={this.switchLang}
                    onClickBack={this.onClickBack}
                    selectDataArea={this.selectDataArea}
                />
            </React.Fragment>
        )
    }
}
export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({})
    ),
    lifecycle({})
)(loginBackendController)
