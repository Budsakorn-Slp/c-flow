import React from 'react'
import { translate } from 'react-switch-lang'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiEmailFastOutline, mdiArrowLeft, mdiRefresh } from '@mdi/js'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { validateEmail } from '../../../../constant'
class forgotPasswordViews extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            email: '',
            password: '',
            isOtpCorrect: false,
            confirmNewPassword: '',
            newPassword: '',
            otp: '',
            emailValidate: false
        }
    }

    onChange = (event) => {
        const name = event.target.name
        const value = event.target.value
        this.setState({ [name]: value })
        if (name === 'email') {
            const checkEmail = validateEmail(value)
            this.setState({ emailValidate: checkEmail })
        }
    }
    handleKeyPress = (event, type) => {
        if (event.key === 'Enter') {
            if (type === 'email') {
                if (this.state.emailValidate) {
                    this.callVerifyForgot()
                }
            } else if (type === 'otp') {
                this.checkOtp()
            } else if (type === 'password') {
                this.onCallSendNewPassword()
            }
        }
    }
    onCallSendNewPassword = () => {
        const { confirmNewPassword, newPassword, otp } = this.state
        const { t, newPassObj } = this.props
        if (confirmNewPassword === newPassword) {
            let body = {
                email: newPassObj.email,
                genCode: otp,
                refCode: newPassObj.refCode,
                newPassword: newPassword
            }
            this.props.onCallSendNewPassword(body)
        } else {
            toast.error(t('forgotPassword.passwordNotMatch'), {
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
    checkOtp = () => {
        const { otp } = this.state
        const { t, newPassObj } = this.props
        if (newPassObj.genCode === otp) {
            this.setState({ isOtpCorrect: true })
        } else {
            toast.error(t('forgotPassword.optNotMatch'), {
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
    callVerifyForgot = () => {
        let body = {
            email: this.state.email
        }
        this.props.callVerifyForgot(body)
    }

    switchLang = (lang) => {
        this.props.switchLang(lang)
    }
    render() {
        const { email, confirmNewPassword, newPassword, isOtpCorrect, otp, emailValidate } = this.state
        const { t, timer, isSended, isEngLang } = this.props
        return (
            <React.Fragment>
                <div className="min-h-screen  py-6 flex flex-col justify-center sm:py-12 bg-main-cover">
                    <div className="relative py-3 w-full sm:w-[80%] xl:w-[50%] sm:mx-auto">
                        <div className="opacity-90 absolute inset-0 bg-gradient-to-r from-[#8ab2e4]  to-[#4478b5] shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
                        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
                            <div className="max-w-md mx-auto">
                                <div className="divide-y divide-gray-200">
                                    {!isSended ? (
                                        <div className="p pb-4 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                                            <div>
                                                <h1 className="text-4xl font-semibold text-center">{t('login.forgot')}</h1>
                                            </div>
                                            <div className="relative">
                                                <p htmlFor="email" className="text-xl ">
                                                    {t('login.email')}
                                                </p>
                                                <div className="flex items-center">
                                                    <input
                                                        placeholder="email"
                                                        onChange={this.onChange}
                                                        name={'email'}
                                                        value={email}
                                                        autoComplete="off"
                                                        onKeyPress={(e) => this.handleKeyPress(e, 'email')}
                                                        className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none emailInputLogin"
                                                    />
                                                </div>
                                            </div>
                                            <div className="relative flex justify-between !mt-8">
                                                <Button className="btnBlue baseBtn !mx-0 !w-[48%]" onClick={this.callVerifyForgot} disabled={!emailValidate}>
                                                    <div className="wrapperIconBtn">
                                                        <Icon path={mdiEmailFastOutline} size={1.2} />
                                                    </div>
                                                    <div className="wrapperContentBtn textBtn">{`${t('forgotPassword.send')}`}</div>
                                                    <div></div>
                                                </Button>
                                                <Button onClick={this.props.onClickBackPage} className="btnGray baseBtn !mx-0 !w-[48%]">
                                                    <div className="wrapperIconBtn">
                                                        <Icon path={mdiArrowLeft} size={1.2} />
                                                    </div>
                                                    <div className="wrapperContentBtn textBtn">{t('button.back')}</div>
                                                    <div></div>
                                                </Button>
                                            </div>
                                        </div>
                                    ) : !isOtpCorrect ? (
                                        <div className="p pb-4 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                                            <div>
                                                <h1 className="text-4xl font-semibold text-center">{t('forgotPassword.opt')}</h1>
                                            </div>
                                            <p className="text-xl text-center ">{`${t('forgotPassword.msgCheckMail')} ${email.replace(
                                                /(\w{3})[\w.-]+@([\w.]+\w)/,
                                                '$1******@$2'
                                            )}`}</p>
                                            <div className="relative">
                                                <p htmlFor="otp" className="text-xl ">
                                                    {t('forgotPassword.opt')}
                                                </p>
                                                <input
                                                    placeholder={t('forgotPassword.opt')}
                                                    type="text"
                                                    onChange={this.onChange}
                                                    name={'otp'}
                                                    value={otp}
                                                    autoComplete={'off'}
                                                    onKeyPress={(e) => this.handleKeyPress(e, 'otp')}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                                <div className="relative flex justify-between !mt-8 flex-wrap">
                                                    <Button className="btnBlue baseBtn !mx-0 !w-[48%]" onClick={this.checkOtp}>
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiEmailFastOutline} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{`${t('forgotPassword.send')} `}</div>
                                                        <div></div>
                                                    </Button>
                                                    <Button onClick={this.props.onClickBackPage} className="btnGray baseBtn !mx-0 !w-[48%]">
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiArrowLeft} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{t('button.back')}</div>
                                                        <div></div>
                                                    </Button>
                                                </div>
                                                <div className='w-full mt-4'>
                                                    <Button className="btnBlue baseBtn !w-full !mx-0" onClick={this.callVerifyForgot} disabled={timer > 0}>
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiRefresh} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">
                                                            {`${t('forgotPassword.optAgain')} ${timer > 0 ? '(' + timer + ')' : ''}`}
                                                        </div>
                                                        <div></div>
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p pb-4 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                                            <div>
                                                <h1 className="text-4xl font-semibold text-center">{t('forgotPassword.opt')}</h1>
                                            </div>
                                            <div className="relative">
                                                <p htmlFor="password" className="text-xl ">
                                                    {t('login.newPassword')}
                                                </p>
                                                <input
                                                    placeholder={t('login.newPassword')}
                                                    type="password"
                                                    onChange={this.onChange}
                                                    name={'newPassword'}
                                                    value={newPassword}
                                                    autoComplete={'off'}
                                                    onKeyPress={(e) => this.handleKeyPress(e, 'password')}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                                <div className="relative">
                                                    <p htmlFor="password" className="text-xl ">
                                                        {t('login.confirmNewPassword')}
                                                    </p>
                                                    <input
                                                        placeholder={t('login.confirmNewPassword')}
                                                        type="password"
                                                        onChange={this.onChange}
                                                        name={'confirmNewPassword'}
                                                        value={confirmNewPassword}
                                                        autoComplete={'off'}
                                                        onKeyPress={(e) => this.handleKeyPress(e, 'password')}
                                                        className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                    />
                                                </div>
                                                <div className="relative flex justify-between !mt-8 ">
                                                    <Button className="btnBlue baseBtn !mx-0 !w-[48%]" onClick={this.onCallSendNewPassword}>
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiEmailFastOutline} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{`${t('forgotPassword.send')}`}</div>
                                                        <div></div>
                                                    </Button>
                                                    <Button onClick={this.props.onClickBackPage} className="btnGray baseBtn !mx-0 !w-[48%]">
                                                        <div className="wrapperIconBtn ">
                                                            <Icon path={mdiArrowLeft} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{t('button.back')}</div>
                                                        <div></div>
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center justify-center mt-10">
                                    <div className="flex rounded-full border-2 drop-shadow-sm">
                                        <div
                                            className={`w-10 lg:w-16 cursor-pointer drop-shadow-md bounceAnim ${!isEngLang ? '' : 'opacity-20'}`}
                                            onClick={() => this.switchLang('th')}
                                        >
                                            <img src="/assets/images/icon/flagthailandCircle.png" alt="flagTh" className="" />
                                        </div>
                                        <div
                                            className={`w-10 lg:w-16 cursor-pointer drop-shadow-md bounceAnim ${isEngLang ? '' : 'opacity-20'}`}
                                            onClick={() => this.switchLang('en')}
                                        >
                                            <img src="/assets/images/icon/flagEnCircle.png" alt="flagEn" className="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default translate(forgotPasswordViews)
