import React from 'react'
import { withRouter } from 'react-router-dom'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import TopNavbar from './topNavbar'
import { getAllCookies, clearToken, getDisplayName } from '../../../../lib'
import { Modal, Transition } from 'semantic-ui-react'
import { getIsAdmin, getFullName } from '../../../../lib'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { loadAllMenu } from '../../../redux/actions/masterData/menuAPI'
import { getMenus } from '../../../redux/selectors/masterData/menu'
import { translate } from 'react-switch-lang'
import AllMenu from '../../features/share/menu/allMenu'
import { getDataArea } from '../../../../lib'
// import IconButtonMenu from '../../features/share/menu/_iconButtonMenu'
// import ButtonBackToTop from '../../features/documents/views/buttonBackToTop'
class LayoutMenu extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            modalAdminMenu: false
        }
    }
    logout = () => {
        clearToken()
        window.location.replace('/login')
    }
    onClickUser = () => {
        this.props.history.replace('/profile')
    }
    onClickHome = () => {
        this.props.history.replace('/home')
    }
    onClickNoti = () => {
        toast('Empty, no notifications.', {
            position: 'top-right',
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light'
        })
    }
    onClickSetting = () => {
        this.setState({ modalAdminMenu: true })
    }
    onClickMenu = () => {
        window.alert('MENUUUUUUUUUUUUUU!!!')
    }
    onClickTeam = () => {
        this.props.history.replace('/team')
    }
    closeModalAdminMenu = () => {
        this.setState({ modalAdminMenu: false })
    }
    findFirstText = (text) => {
        const firstChar = text.charAt(0)
        return firstChar.toUpperCase()
    }
    onclickAdminMenu = (path) => {
        // console.log('path', path);
        this.props.history.replace(path)
        this.closeModalAdminMenu()
    }
    callMasterPageData = () => {
        // this.props.masterPage()
    }
    componentDidMount = () => {
        this.callMasterPageData()
    }
    // switchDataArea = (area) => {
    //     AuthManager.setDataArea(area)
    // }
    onClickMenu = (menu) => {
        let path = menu.redirectUrl

        path = path.charAt(0) === '/' ? path : '/' + path
        this.props.history.replace(path)
        this.setState({ modalAdminMenu: false })
    }
    onClickToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    render() {
        const { Component, menus } = this.props
        const { modalAdminMenu } = this.state
        let isAdmin = getIsAdmin() === 'true' ? true : false
        let { fullname, email } = getAllCookies()
        const menuFilterOnlyAdmin = Array.isArray(menus) && menus.length > 0 ? menus.filter((b) => b.menuType && b.menuType.isAdminModule) : []
        const fullNameData = getFullName()
        const displayName = getDisplayName()
        const area = getDataArea()
        fullNameData.fullnameTh = fullNameData && fullNameData.fullnameTh ? decodeURIComponent(escape(atob(fullNameData.fullnameTh))) : ''

        return (
            <React.Fragment>
                <div className="layoutMasterWebsite h-screen overflow-hidden">
                    <div className="">
                        <TopNavbar
                            fullname={fullname}
                            email={email}
                            logout={this.logout}
                            onClickUser={this.onClickUser}
                            onClickHome={this.onClickHome}
                            onClickTeam={this.onClickTeam}
                            onClickSetting={this.onClickSetting}
                            onClickNoti={this.onClickNoti}
                            switchDataArea={this.switchDataArea}
                            isAdmin={isAdmin}
                            fullNameData={fullNameData}
                            displayName={displayName}
                            area={area}
                        />
                    </div>
                    <div className=" min-h-fit  component-class p-8 pt-0">{Component && <Component fullname={fullname} />}</div>
                    <Transition visible={modalAdminMenu} animation="scale" duration={500}>
                        <Modal onClose={this.closeModalAdminMenu} open={modalAdminMenu} closeOnDimmerClick={false} closeIcon>
                            <div className="py-2 px-12">
                                <AllMenu allManuData={menuFilterOnlyAdmin} onClickMenu={this.onClickMenu} isAdminMenu={true} />
                            </div>
                        </Modal>
                    </Transition>
                </div>
            </React.Fragment>
        )
    }
}

export default compose(
    translate,
    withRouter,
    connect(
        (state, props) => ({
            menus: getMenus(state)
        }),
        (dispatch, { history }) => ({
            allMyMenu(action) {
                dispatch(loadAllMenu(action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            // this.callMasterPageData()
            let vh = window.innerHeight * 0.01
            // Then we set the value in the --vh custom property to the root of the document
            document.documentElement.style.setProperty('--vh', `${vh}px`)

            window.addEventListener('resize', () => {
                // We execute the same script as before
                let vh = window.innerHeight * 0.01
                document.documentElement.style.setProperty('--vh', `${vh}px`)
            })

            this.props.allMyMenu()
        },
        componentWillUnmount() {
            window.removeEventListener('resize', () => {
                let vh = window.innerHeight * 0.01
                document.documentElement.style.setProperty('--vh', `${vh}px`)
            })
        }
    })
)(LayoutMenu)
