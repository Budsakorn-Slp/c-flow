import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import Home from '../views/home'
import { getAllCookies } from '../../../../../lib'
import { getUserMenuById, changeMenuFav } from '../../../../redux/actions/users'
import { getAllMenu, getMasterPage } from '../../../../redux/actions/menu'
import { getAllMenuData, getMasterPageData } from '../../../../redux/selectors/menu'
import { getUserMenu } from '../../../../redux/selectors/users'
import { REQUEST_STATE } from '../../../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
class HomeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            user: getAllCookies(),
            setDefaultData: true,
            allMenuData: [],
            favMenuData: [],
            defaultMenu: []
        }
    }
    componentDidMount() {
        this.props.getUserMenuById()
        // this.props.getMenuDefault()
        this.props.getAllMenu()
        this.props.getMasterPage()
    }
    changeMenuFav = (role) => {
        const { masterPageData } = this.props
        let datas = []
        if (role === 'default') {
            Array.isArray(masterPageData.defaultMenus) &&
                masterPageData.defaultMenus.forEach((element) => {
                    let obj = {
                        menuId: element.menuId,
                        position: element.position
                    }
                    datas.push(obj)
                })
            let value = { datas }
            this.props.changeMenuFav(value, this.onCallChangeMenu)
        } else {
            const { favMenuData } = this.state
            favMenuData.forEach((element) => {
                let obj = {
                    menuId: element.menuId ? element.menuId : element.id,
                    position: element.position
                }
                datas.push(obj)
            })
            let value = { datas: datas }
            this.props.changeMenuFav(value, this.onCallChangeMenu)
        }
    }
    onCallChangeMenu = (returnData) => {
        const { result, data } = returnData
        if (result && data) {
            data.forEach((val) => {
                val.nameEn = val.menu.nameEn
                val.nameTh = val.menu.nameTh
                val.redirectUrl = val.menu.redirectUrl
            })
            this.setState({ favMenuData: data })
        }
    }
    setDataDefault = () => {
        const { allManuData, userMenu, masterPageData } = this.props
        masterPageData &&
            Array.isArray(masterPageData.defaultMenus) &&
            masterPageData.defaultMenus.length > 0 &&
            masterPageData.defaultMenus.map((val) => {
                val.nameEn = val.menu.nameEn
                val.nameTh = val.menu.nameTh
                val.redirectUrl = val.menu.redirectUrl
                return val
            })
        Array.isArray(userMenu) &&
            userMenu.length > 0 &&
            userMenu.map((val) => {
                val.nameEn = val.menu.nameEn
                val.nameTh = val.menu.nameTh
                val.redirectUrl = val.menu.redirectUrl
                return val
            })
        this.setState({
            allMenuData: allManuData,
            favMenuData: userMenu.length > 0 ? userMenu : masterPageData.defaultMenus,
            defaultMenu: masterPageData.defaultMenus,
            setDefaultData: false
        })
    }
    defaultFavMenu = () => {
        const { userMenu, masterPageData } = this.props
        this.setState({ favMenuData: userMenu.length > 0 ? userMenu : masterPageData.defaultMenus })
    }
    addFavMenu = (data, index) => {
        const { favMenuData } = this.state
        let ids = favMenuData.map((item) => {
            return item['menuId']
        })
        let checkDup = ids.some((e) => e === data.id)
        if (!checkDup && favMenuData.length < 6) {
            let array = [...favMenuData]
            data.position = array.length + 1
            data.menuId = data.menuId ? data.menuId : data.id
            array.push(data)
            this.setState({ favMenuData: array })
        }
    }
    delFavMenu = (data, index) => {
        const { favMenuData } = this.state
        let array = [...favMenuData]
        array.splice(index, 1)
        this.setState({ favMenuData: array })
    }
    resetFavMenu = () => {
        const { userMenu } = this.props
        userMenu.forEach((val) => {
            val.nameEn = val.menu.nameEn
            val.nameTh = val.menu.nameTh
            val.redirectUrl = val.menu.redirectUrl
        })
        this.setState({ favMenuData: userMenu })
    }
    onClickMenu = (menu) => {
        console.log('menu', menu)
        let path = menu.redirectUrl

        path = path.charAt(0) === '/' ? path : '/' + path
        this.props.history.replace(path)
    }
    onClickAnnouncement = (id) => {
        this.props.history.replace(`/announcement/${id}`)
    }
    componentDidUpdate(prevProps) {
        const { masterPageData, allManuData, userMenu } = this.props
        if (masterPageData !== REQUEST_STATE && allManuData !== REQUEST_STATE && userMenu !== REQUEST_STATE && this.state.setDefaultData) {
            this.setDataDefault()
        }
    }
    render() {
        const { masterPageData } = this.props
        const { allMenuData, favMenuData,defaultMenu } = this.state
        const defaultMenuDataSortByPositions =
            Array.isArray(defaultMenu) && defaultMenu.length > 0
                ? defaultMenu.sort((a, b) => a.position > b.position)
                : []
        return (
            <React.Fragment>
                <Home
                    defaultMenuDataSortByPositions={defaultMenuDataSortByPositions}
                    defaultMenuData={favMenuData}
                    allManuData={allMenuData}
                    masterPageData={masterPageData}
                    changeMenuFav={this.changeMenuFav}
                    addFavMenu={this.addFavMenu}
                    delFavMenu={this.delFavMenu}
                    resetFavMenu={this.resetFavMenu}
                    onClickMenu={this.onClickMenu}
                    defaultFavMenu={this.defaultFavMenu}
                    onClickAnnouncement={this.onClickAnnouncement}
                />
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            // defaultMenuData: getDefaultMenu(state),
            allManuData: getAllMenuData(state),
            userMenu: getUserMenu(state),
            masterPageData: getMasterPageData(state)
        }),
        (dispatch) => ({
            getUserMenuById(id, action) {
                dispatch(getUserMenuById(id, action))
            },
            changeMenuFav(body, action) {
                dispatch(changeMenuFav(body, action))
            },
            getAllMenu() {
                dispatch(getAllMenu())
            },
            // getMenuDefault() {
            //     dispatch(getMenuDefault())
            // },
            getMasterPage() {
                dispatch(getMasterPage())
            }
        })
    ),
    lifecycle({})
)(HomeController)
