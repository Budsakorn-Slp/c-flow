import React from 'react'
import { translate } from 'react-switch-lang'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiLoginVariant, mdiMicrosoftOffice, mdiArrowLeft, mdiArrowRight } from '@mdi/js'
import { checkArrayAlready } from '../../../../constant'
class formLoginBackendViews extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            email: '',
            password: '',
            confirmNewPassword: '',
            newPassword: ''
        }
    }

    onChange = (event) => {
        const name = event.target.name
        const value = event.target.value
        this.setState({ [name]: value })
    }

    submitData = () => {
        const { email, password } = this.state
        const emailSplit = `${email.split('@')[0]}@cigblusolutions.com`
        this.props.callVerifyAPI(emailSplit, password)
    }
    officeLogin = () => {
        this.props.login()
    }
    submitDataChangePass = () => {
        const { email, password, newPassword } = this.state
        const emailSplit = `${email.split('@')[0]}@cigblusolutions.com`
        this.props.callNewPasswordVerify(emailSplit, password, newPassword)
    }
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            if (this.props.isFirstLoginTime) {
                this.submitDataChangePass()
            } else {
                this.submitData()
            }
        }
    }
    loginO365 = () => {
        this.props.logino365()
    }
    switchLang = (lang) => {
        this.props.switchLang(lang)
    }
    onClickBack = () => {
        this.props.onClickBack()
    }
    onSelectDataArea = (val) => {
        this.props.selectDataArea(val)
    }
    render() {
        const { email, password, confirmNewPassword, newPassword } = this.state
        const { t, isFirstLoginTime, isEngLang, dataAreaList, isSelectDataArea } = this.props
        return (
            <React.Fragment>
                <div className="min-h-screen  py-6 flex flex-col justify-center sm:py-12 bg-main-cover">
                    <div className="relative py-3 w-[90%] sm:w-[80%] xl:w-[50%] mx-auto rounded-md ">
                        <div className="rounded-md  opacity-90 absolute inset-0 bg-gradient-to-r from-[#8ab2e4]  to-[#4478b5] shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
                        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
                            {!isFirstLoginTime && !isSelectDataArea && (
                                <div className="max-w-md mx-auto">
                                    <div>
                                        <h1 className="text-4xl font-semibold text-center">{t('login.title')}</h1>
                                    </div>
                                    <div className="divide-y divide-gray-200">
                                        <div className="py-8 pb-4 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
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
                                                        className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none !rounded-r-0 emailInputLogin"
                                                    />
                                                    <div className="px-2 bg-gray-300 rounded-r-lg h-[40px] flex items-center">
                                                        @cigblusolutions.com
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="relative">
                                                <p htmlFor="password" className="text-xl ">
                                                    {t('login.password')}
                                                </p>
                                                <input
                                                    placeholder={t('login.password')}
                                                    type="password"
                                                    onChange={this.onChange}
                                                    name={'password'}
                                                    value={password}
                                                    autoComplete={'off'}
                                                    onKeyPress={this.handleKeyPress}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                            </div>
                                            <div className="flex justify-end">
                                                <span
                                                    className="text-[#4478b5] hover:underline cursor-pointer text-center"
                                                    onClick={this.props.forgotPassword}
                                                >
                                                    {t('login.forgot')}
                                                </span>
                                            </div>
                                            <div className="relative flex justify-center !mt-8 ">
                                                <Button className="btnBlue baseBtn" onClick={this.submitData}>
                                                    <div className="wrapperIconBtn">
                                                        <Icon path={mdiLoginVariant} size={1.2} />
                                                    </div>
                                                    <div className="wrapperContentBtn textBtn">{t('login.signinNormal')}</div>
                                                    <div></div>
                                                </Button>
                                                <Button onClick={this.loginO365} className="btnOrange baseBtn">
                                                    <div className="wrapperIconBtn">
                                                        <Icon path={mdiMicrosoftOffice} size={1.2} />
                                                    </div>
                                                    <div className="wrapperContentBtn textBtn">{t('login.signin')}</div>
                                                    <div></div>
                                                </Button>
                                            </div>
                                            <div className="flex items-center justify-center pt-6">
                                                <div className="flex rounded-full border-2 drop-shadow-sm">
                                                    <div
                                                        className={`w-10 lg:w-16 cursor-pointer drop-shadow-md bounceAnim ${
                                                            !isEngLang ? '' : 'opacity-20'
                                                        }`}
                                                        onClick={() => this.switchLang('th')}
                                                    >
                                                        <img src="/assets/images/icon/flagthailandCircle.png" alt="flagTh" className="" />
                                                    </div>
                                                    <div
                                                        className={`w-10 lg:w-16 cursor-pointer drop-shadow-md bounceAnim ${
                                                            isEngLang ? '' : 'opacity-20'
                                                        }`}
                                                        onClick={() => this.switchLang('en')}
                                                    >
                                                        <img src="/assets/images/icon/flagEnCircle.png" alt="flagEn" className="" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {isFirstLoginTime && !isSelectDataArea && (
                                <div className="max-w-md mx-auto">
                                    <div>
                                        <h1 className="text-4xl font-semibold text-center">{t('login.neverChangeYourPassword')}</h1>
                                    </div>
                                    <div className="divide-y divide-gray-200">
                                        <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                                            <div className="relative">
                                                <p htmlFor="Password" className="text-xl ">
                                                    {t('login.newPassword')}
                                                </p>
                                                <input
                                                    placeholder="New Password"
                                                    type="password"
                                                    onChange={this.onChange}
                                                    name={'newPassword'}
                                                    value={newPassword}
                                                    autoComplete={'off'}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                            </div>
                                            <div className="relative">
                                                <p htmlFor="password" className="text-xl ">
                                                    {t('login.confirmPassword')}
                                                </p>
                                                <input
                                                    placeholder="Confirm New Password"
                                                    type="password"
                                                    onChange={this.onChange}
                                                    onKeyPress={this.handleKeyPress}
                                                    name={'confirmNewPassword'}
                                                    value={confirmNewPassword}
                                                    autoComplete={'off'}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                            </div>
                                            <div className="relative flex justify-center !mt-4">
                                                <div className="relative flex justify-center !mt-8 ">
                                                    <Button
                                                        onClick={this.submitDataChangePass}
                                                        className="btnBlue baseBtn"
                                                        disabled={!confirmNewPassword || !newPassword || confirmNewPassword !== newPassword}
                                                    >
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiLoginVariant} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{t('login.signinNormal')}</div>
                                                        <div></div>
                                                    </Button>
                                                    <Button onClick={this.loginO365} className="btnOrange baseBtn">
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiMicrosoftOffice} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{t('login.signin')}</div>
                                                        <div></div>
                                                    </Button>
                                                </div>
                                                <div className="flex items-center justify-center pt-6">
                                                    <div className="flex rounded-full border-2 drop-shadow-sm">
                                                        <div
                                                            className={`w-10 lg:w-16 cursor-pointer drop-shadow-md bounceAnim ${
                                                                !isEngLang ? '' : 'opacity-20'
                                                            }`}
                                                            onClick={() => this.switchLang('th')}
                                                        >
                                                            <img src="/assets/images/icon/flagthailandCircle.png" alt="flagTh" className="" />
                                                        </div>
                                                        <div
                                                            className={`w-10 lg:w-16 cursor-pointer drop-shadow-md bounceAnim ${
                                                                isEngLang ? '' : 'opacity-20'
                                                            }`}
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
                            )}
                            {isSelectDataArea && (
                                <div className="max-w-md mx-auto">
                                    <div>
                                        <h1 className="text-4xl font-semibold text-center">{t('login.selectDataArea')}</h1>
                                    </div>
                                    <div className="flex flex-wrap justify-around mt-8">
                                        {checkArrayAlready(dataAreaList) ? (
                                            dataAreaList.map((val) => {
                                                return (
                                                    <Button className="btnBlue baseBtn" onClick={() => this.onSelectDataArea(val)}>
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiArrowRight} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn">{val}</div>
                                                    </Button>
                                                )
                                            })
                                        ) : (
                                            <div>123</div>
                                        )}
                                    </div>
                                    <div className="w-full flex justify-center mt-8">
                                        <Button className="btnGray baseBtn" onClick={this.onClickBack}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiArrowLeft} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">{t('button.back')}</div>
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default translate(formLoginBackendViews)
