import React from 'react'
import { translate } from 'react-switch-lang'
import FormForgot from '../views/forgotPasswordViews'
import { withRouter } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { authForgotPassword } from '../../../../redux/actions/actionAuth'
import VerifyService from '../../../../services/loginAPI'
import { getLanguage, setLanguage } from 'react-switch-lang'
class forgotPasswordController extends React.Component {
    constructor(props) {
        super(props)
        this.VerifyService = new VerifyService()
        this.state = {
            timer: 0,
            isSended: false,
            email: '',
            genCode: '',
            refCode: '',
            newPassObj: {}
        }
    }
    callVerifyForgot = (body) => {
        this.VerifyService.forgotPassword(body).then((tokenData) => {
            const { result, data, errors } = tokenData
            if (result && data) {
                this.setState({ timer: 60, isSended: true, newPassObj: data }, () => {
                    this.handleTimer()
                })
            } else {
                if (!result) {
                    if (Array.isArray(errors)) {
                        errors.map((e) => {
                            toast.error(e.message, {
                                position: 'top-right',
                                autoClose: 5000,
                                hideProgressBar: false,
                                closeOnClick: true,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined
                            })
                            return e
                        })
                    }
                }
            }
        })
    }
    handleTimer = () => {
        let time = this.state.timer
        const decreaseTime = () => {
            time = time - 1
            this.setState({ timer: time })
            if (time > 0) {
                setTimeout(decreaseTime, 1000)
            }
        }
        time > 0 ? decreaseTime() : this.setState({ timer: 0 })
    }
    calledRequestForgot = (returnData) => {
        console.log('returnData', returnData)
    }
    onClickBackPage = () => {
        this.props.history.replace('/login')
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
    onCallSendNewPassword = (body) => {
        const { t } = this.props
        this.VerifyService.sendNewPassword(body).then((tokenData) => {
            const { result, data, errors } = tokenData
            if (result && data) {
                toast.success(t('forgotPassword.changePassSuccess'), {
                    position: 'top-right',
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined
                })
                this.props.history.replace('/login')
            } else {
                if (!result) {
                    if (Array.isArray(errors)) {
                        errors.map((e) => {
                            toast.error(e.message, {
                                position: 'top-right',
                                autoClose: 5000,
                                hideProgressBar: false,
                                closeOnClick: true,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined
                            })
                            return e
                        })
                    }
                }
            }
        })
    }
    render() {
        const { timer, isSended, newPassObj } = this.state
        let lang = getLanguage()
        let isEngLang = lang === 'en' ? true : false
        return (
            <FormForgot
                callVerifyForgot={this.callVerifyForgot}
                onClickBackPage={this.onClickBackPage}
                onCallSendNewPassword={this.onCallSendNewPassword}
                timer={timer}
                isSended={isSended}
                newPassObj={newPassObj}
                isEngLang={isEngLang}
                switchLang={this.switchLang}
            />
        )
    }
}
export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({
            authForgotPassword(body, actions) {
                dispatch(authForgotPassword())
            }
        })
    ),
    lifecycle({})
)(forgotPasswordController)
