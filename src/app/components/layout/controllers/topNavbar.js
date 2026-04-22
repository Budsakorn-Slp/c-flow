import React from 'react'
import { withRouter } from 'react-router-dom'
import { connect } from 'react-redux'
import { getLanguage, setLanguage, translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { Popup } from 'semantic-ui-react'
import LogoComp from '../../features/share/components/logo'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiLogout } from '@mdi/js'
import { dataArea } from '../../../constant'
// import menuLists from '../../../constant';
class TopNavbar extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            animationMenu: 'slide left',
            animation: 'fade up',
            duration: 400,
            openLogout: false,
            openMenu: false,
            onOpenLogout: false
        }
    }
    handleClick = () => this.setState((prevState) => ({ open: !prevState.open }))
    handleClickMenu = () => this.setState((prevState) => ({ openMenu: !prevState.open }))
    handleClose = () => this.setState({ open: false })
    handleCloseMenu = () => {
        this.setState({ openMenu: false })
    }
    handleItemClickProFile = (name, path) => {
        this.setState({ activeItem: path })
        this.props.history.replace(path)
        if (this.props.handleCloseMenu) {
            this.props.handleCloseMenu()
        }
        if (name === 'Sign out') {
            this.logout()
        }
    }
    logout = () => {
        this.props.logout()
    }
    onChange = (e, { name, value, text }) => {
        this.setState({ langDefult: text })
        this.switchLang(value)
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
    switchDataArea = (area) => {
        this.props.switchDataArea(area)
    }
    onClickHome = () => {
        this.props.onClickHome()
    }
    onClickUser = () => {
        this.props.onClickUser()
    }
    onClickNoti = () => {
        this.props.onClickNoti()
    }
    onClickSetting = () => {
        this.props.onClickSetting()
    }
    onClickMenu = () => {
        this.props.onClickMenu()
    }
    onClickTeam = () => {
        this.props.onClickTeam()
    }

    render() {
        const { isAdmin, t, displayName, area } = this.props
        let lang = getLanguage()
        let isEngLang = lang === 'en' ? true : false
        return (
            <React.Fragment>
                {/* bg-[#d0d0d0bd] */}
                <div className="px-6 py-8 wrapper-navbar-top ">
                    <div className="h-20 lg:h-28 w-full  !flex !justify-between items-center">
                        <div className="w-1/2 flex items-end">
                            <div className="w-fit cursor-pointer mr-2" onClick={this.onClickHome}>
                                <LogoComp onClick={this.onClickHome} />
                            </div>
                            <div className="mx-2 bg-[#4879ed] text-white p-1 px-4 rounded-md ">{area}</div>
                            {/* <div className="mx-2 flex items-center ">
                                <div className={`flex  border-2 drop-shadow-sm  rounded-full}`}>
                                    {dataArea.map((val, i) => {
                                        return (
                                            <div
                                                className={`w-10 lg:w-20 cursor-pointer drop-shadow-md transition-all p-2 ${
                                                    area === val.name ? 'bg-[#4879ed] text-white' : 'bg-white opacity-80'
                                                }`}
                                                onClick={() => this.switchDataArea(val.name)}
                                            >
                                                <div className="text-center text-xl">{val.name}</div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div> */}
                        </div>
                        <div className="!flex !justify-end">
                            <div className="max-w-[200px] truncate text-2xl flex items-center font-semibold px-3  lg:hidden absolute top-[4px] right-[16px]">
                                <div>{`${t('share.welcomeText')} ${displayName ? displayName.display_name : '-'}`}</div>
                            </div>
                            <div className="max-w-[200px] truncate text-2xl items-center font-semibold px-3 hidden lg:flex">
                                <div>{`${t('share.welcomeText')} ${displayName ? displayName.display_name : '-'}`}</div>
                            </div>
                            <div className="pl-2 flex items-center mr-2">
                                <div className="flex rounded-full border-2 drop-shadow-sm">
                                    <div
                                        className={`w-10 lg:w-20 cursor-pointer drop-shadow-md bounceAnim ${!isEngLang ? '' : 'opacity-20'}`}
                                        onClick={() => this.switchLang('th')}
                                    >
                                        <img src="/assets/images/icon/flagthailandCircle.png" alt="flagTh" className="" />
                                    </div>
                                    <div
                                        className={`w-10 lg:w-20 cursor-pointer drop-shadow-md bounceAnim ${isEngLang ? '' : 'opacity-20'}`}
                                        onClick={() => this.switchLang('en')}
                                    >
                                        <img src="/assets/images/icon/flagEnCircle.png" alt="flagEn" className="" />
                                    </div>
                                </div>
                            </div>

                            {isAdmin && (
                                <Popup
                                    trigger={
                                        <div className="pl-4">
                                            <div className="w-10 lg:w-20 cursor-pointer bounceAnim drop-shadow-md" onClick={this.onClickSetting}>
                                                <img src="/assets/images/icon/maintenance_admin_setting.png" alt="maintenance_admin_setting_button" />
                                            </div>
                                        </div>
                                    }
                                    content={`${t('adminSetting')}`}
                                    basic
                                />
                            )}
                            <Popup
                                trigger={
                                    <div className="pl-4">
                                        <div className="w-10 lg:w-20 cursor-pointer bounceAnim drop-shadow-md" onClick={this.onClickUser}>
                                            <img src="/assets/images/icon/settings_user.png" alt="settings_user_button" />
                                        </div>
                                    </div>
                                }
                                content={`${t('profile')}`}
                                basic
                            />
                            <Popup
                                trigger={
                                    <div className="pl-4">
                                        <div className="w-10 lg:w-20 cursor-pointer bounceAnim drop-shadow-md	" onClick={this.onClickTeam}>
                                            <img src="/assets/images/icon/teamwork.png" alt="teamicon_button" />
                                        </div>
                                    </div>
                                }
                                content={`${t('team')}`}
                                basic
                            />
                            <Popup
                                trigger={
                                    <div className="pl-4">
                                        <div className="w-10 lg:w-20 cursor-pointer bounceAnim drop-shadow-md" onClick={this.onClickNoti}>
                                            <img src="/assets/images/icon/notification.png" alt="notification_button" />
                                        </div>
                                    </div>
                                }
                                content={`${t('notifitions')}`}
                                basic
                            />

                            <Popup
                                trigger={
                                    <div className="pl-4">
                                        <div className="w-10 lg:w-20 cursor-pointer bounceAnim drop-shadow-md logOutButton">
                                            <img src="/assets/images/icon/turnOff.png" alt="logout_button" />
                                        </div>
                                    </div>
                                }
                                className="logoutWrapper"
                                on="click"
                                basic
                                onClose={() => this.setState({ onOpenLogout: false })}
                                onOpen={() => this.setState({ onOpenLogout: true })}
                            >
                                <div>
                                    <Button className="btnRed baseBtn " onClick={this.logout}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiLogout} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn">{t('common.logout')}</div>
                                    </Button>
                                </div>
                            </Popup>
                            {/* <div className="pl-2">
                                <Label className="!rounded-full bg-[#F7F7F7] !p-4 cursor-pointer !w-14 !h-14" onClick={this.onClickChangeLang}>
                                    <Icon name="bell" size="big" className="!flex !justify-center !m-0 text-black "></Icon>
                                </Label>
                            </div> */}
                        </div>
                    </div>
                </div>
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
    lifecycle({
        componentDidMount() {
            setLanguage('th')
        }
    })
)(TopNavbar)
