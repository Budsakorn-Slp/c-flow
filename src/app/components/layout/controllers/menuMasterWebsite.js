import React from 'react'
import { withRouter } from 'react-router-dom'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { Icon, Flag } from 'semantic-ui-react'
import { menuLists, menuAdminLists } from '../../../constant'
import { getLanguage, setLanguage, translate } from 'react-switch-lang'
// import menuLists from '../../../constant';
class MenuMasterWebsite extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            activeItem: this.props.match.url === '/' ? '/home' : this.props.match.url
        }
    }
    setUrl = (url) => {
        window.history.pushState('', '', url)
    }
    handleItemClick = (name, path) => {
        this.setState({ activeItem: path })
        this.props.history.replace(path)
        if (this.props.handleCloseMenu) {
            this.props.handleCloseMenu()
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
    convertStringToBool = (value) => {
        return value === 'true'
    }
    render() {
        const { isAdmin } = this.props
        const { activeItem } = this.state
        let lang = getLanguage()
        let isEngLang = lang === 'en'
        let isAdminMenu = this.convertStringToBool(isAdmin)
        return (
            <React.Fragment>
                <div className="h-screen max-h-fit lg:p-8 ">
                    <div className="shadow inset-0 bg-orange-500 !text-white h-full max-h-fit p-6 pt-12 lg:rounded-3xl flex flex-col justify-between overflow-hidden">
                        <div className="">
                            <div className="flex  items-center">
                                <Icon.Group size="big" className=" !mr-4 !flex h-16 w-16 !items-center !justify-center rounded-full p-4">
                                    <Icon name="database" className="!text-white !mr-0 !flex !items-center !justify-center !font-normal" />
                                    {/* <Icon name="align left" size="mini" className="!text-slate-700 !mt-1 !font-normal" /> */}
                                </Icon.Group>
                                <p className="text-4xl font-semibold text-white">IMS</p>
                            </div>
                            <hr className="my-8"></hr>
                            <div className="overflow-y-auto menu-height">
                                <div className="!bg-transparent">
                                    {menuLists.map((menu, i) => {
                                        return (
                                            <div key={i}>
                                                <h3 className="text-2xl font-semibold text-orange-900 mb-2">
                                                    {isEngLang ? menu.nameEN : menu.nameTH}
                                                </h3>
                                                {menu.menus.map((subMenu, index) => {
                                                    return (
                                                        <div
                                                            onClick={() => this.handleItemClick(subMenu.nameEN, subMenu.path)}
                                                            className={`${
                                                                activeItem.includes(subMenu.pageName)
                                                                    ? '!bg-orange-700 !text-white rounded-md'
                                                                    : '!text-white'
                                                            } !flex pl-6 py-4 cursor-pointer hover-menu`}
                                                            key={index}
                                                        >
                                                            <Icon name={subMenu.icon} className="!ml-0 !mr-4" />
                                                            {isEngLang ? subMenu.nameEN : subMenu.nameTH}
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        )
                                    })}
                                </div>
                                <hr className="my-8 "></hr>
                                <div className="!bg-transparent">
                                    {isAdminMenu &&
                                        menuAdminLists.map((menu, i) => {
                                            return (
                                                <div key={i}>
                                                    <h3 className="text-md text-zinc-400">{isEngLang ? menu.nameEN : menu.nameTH}</h3>
                                                    {menu.menus.map((subMenu, index) => {
                                                        return (
                                                            <div
                                                                onClick={() =>
                                                                    this.handleItemClick(isEngLang ? subMenu.nameEN : subMenu.nameTH, subMenu.path)
                                                                }
                                                                className={`${
                                                                    activeItem.includes(subMenu.pageName)
                                                                        ? '!bg-orange-700 !text-white rounded-md'
                                                                        : '!text-white'
                                                                } !flex pl-6 py-4 cursor-pointer hover-menu`}
                                                                key={index}
                                                            >
                                                                <Icon name={subMenu.icon} className="!ml-0 !mr-4" />
                                                                {isEngLang ? subMenu.nameEN : subMenu.nameTH}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            )
                                        })}
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div>v 1.0.0</div>
                            <div className="flex p-2">
                                <div className=" flex items-center ">
                                    <div
                                        onClick={() => this.switchLang('th')}
                                        className={`!h-14 !m-0 !flex !justify-center !items-center !cursor-pointer !px-4 !py-2 ${
                                            lang === 'th' ? 'bg-orange-700 rounded-md' : ''
                                        }`}
                                    >
                                        <Flag name="th" className="!m-0" />
                                    </div>
                                    <div
                                        onClick={() => this.switchLang('en')}
                                        className={`!h-14 !m-0 !flex !justify-center !items-center !cursor-pointer !px-4 !py-2 ${
                                            lang === 'en' ? 'bg-orange-700 rounded-md' : ''
                                        }`}
                                    >
                                        <Flag name="gb" className="!m-0" />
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
export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({})
    ),
    lifecycle({
        componentDidMount() {}
    })
)(MenuMasterWebsite)
