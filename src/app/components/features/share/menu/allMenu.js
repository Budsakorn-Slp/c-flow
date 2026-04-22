import React from 'react'
import { getLanguage, translate } from 'react-switch-lang'
import { Icon } from 'semantic-ui-react'
import IconButtonMenu from './_iconButtonMenu'

class AllMenu extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            activeItem: 'home',
            isActtiveEdit: false
        }
    }
    btnAction = () => {
        const { isActtiveEdit } = this.state
        this.setState({ isActtiveEdit: !isActtiveEdit })
        if (isActtiveEdit) {
            this.props.changeMenuFav()
        }
    }
    btnActionCancel = () => {
        this.setState({ isActtiveEdit: false })
        this.props.defaultFavMenu()
    }
    findFirstText = (text) => {
        const firstChar = text ? text.charAt(0) : ''
        return firstChar.toUpperCase()
    }
    changeDefault = () => {
        this.props.changeDefault()
    }
    changeMenuFav = () => {
        this.props.changeMenuFav()
    }
    addFavMenu = (data, index) => {
        this.props.addFavMenu(data, index)
    }
    delFavMenu = (data, index) => {
        this.props.delFavMenu(data, index)
    }
    resetFavMenu = () => {
        this.props.resetFavMenu()
    }
    onClickMenu = (menu) => {
        this.props.onClickMenu(menu)
    }

    groupCategoryMenu = (datas) => {
        let newMenuArray = []
        datas.forEach((element) => {
            let teamCode = element.menuType && element.menuType.code ? element.menuType.code : null
            let newMenuFilter = []
            newMenuFilter = newMenuArray.filter((b) => b.groupCode === teamCode)
            if (Array.isArray(newMenuFilter) && newMenuFilter.length === 0) {
                newMenuArray.push({
                    groupCode: teamCode,
                    menuType: element.menuType
                })
            }
        })

        let newMenuByGroup = newMenuArray.map((bz) => {
            let menuFilter = datas.filter((b) => b.menuType.code === bz.groupCode)
            return {
                groupCode: bz,
                menus: menuFilter
            }
        })
        return newMenuByGroup
    }

    render() {
        const { isActtiveEdit } = this.state
        const { t, allManuData, defaultMenuData, isAdminMenu } = this.props
        const langEn = getLanguage() === 'en'
        let menus = allManuData
        let menusGroupFilterNotAdmin = Array.isArray(menus) && menus.length > 0 ? isAdminMenu ? menus : menus.filter(b => !b.menuType.isAdminModule) : []
        let menusByCategory = this.groupCategoryMenu(menusGroupFilterNotAdmin)
        let favMenu = defaultMenuData
        return (
            <React.Fragment>
                <div className="pt-6">
                    {
                        !isAdminMenu &&
                        <div className="sticky">
                            <div className="flex justify-between">
                                <h1>{t('menu.myFav')}</h1>
                                <div className="flex items-start">
                                    <div className="text-slate-700 font-bold cursor-pointer mr-4 text-xl" onClick={this.changeDefault}>
                                        {t('menu.resetDefault')}
                                    </div>
                                    <div className="text-slate-700 underline cursor-pointer mr-4 text-xl" onClick={this.btnAction}>
                                        {/* Save/Edit */}
                                        {isActtiveEdit ? t('common.save') : t('common.edit')}
                                    </div>
                                    {
                                        isActtiveEdit &&
                                        <div className="text-red-700 cursor-pointer text-xl" onClick={this.btnActionCancel}>
                                            {t('common.cancel')}
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className="flex w-full justify-start py-6 allMenuFlex" >
                                {favMenu.length > 0 &&
                                    favMenu.map((data, i) => {
                                        return (
                                            // <div key={i}>
                                            //     <div className="mr-8 relative">
                                            //         <div
                                            //             onClick={() => !isActtiveEdit && this.onClickMenu(menu)}
                                            //             className="w-[80px] h-[80px] rounded-full bg-slate-600 mb-2 flex justify-center items-center text-4xl text-white  hover:cursor-pointer"
                                            //         >
                                            //             {this.findFirstText(menu.nameEn)}
                                            //         </div>
                                            //         <div className="text-center">{menu.nameEn}</div>
                                            //         {isActtiveEdit && (
                                            //             <Icon
                                            //                 name="minus"
                                            //                 className="absolute top-0 right-0 bg-white border-2 border-red-700 text-red-700 cursor-pointer"
                                            //                 circular
                                            //                 onClick={() => this.delFavMenu(menu, i)}
                                            //             ></Icon>
                                            //         )}
                                            //     </div>
                                            // </div>
                                            <IconButtonMenu
                                                isActtiveEdit={isActtiveEdit}
                                                index={i}
                                                onClickMenu={this.onClickMenu}
                                                data={data}
                                                onClickIcon={this.delFavMenu}
                                                create={false}
                                                isFavMenu={true}
                                            />
                                        )
                                    })}
                                {isActtiveEdit && (
                                    <div className="cursor-pointer w-[80px] h-[80px] rounded-full bg-white border-2 border-slate-600 mb-2 flex justify-center items-center text-5xl ">
                                        <Icon onClick={this.resetFavMenu} name="refresh" className=" text-slate-600"></Icon>
                                    </div>
                                )}
                            </div>
                            <hr className="my-6 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                        </div>
                    }
                    <div className="overflow-y-scroll max-h-[35vh]">
                        {Array.isArray(menusByCategory) &&
                            menusByCategory.length > 0 &&
                            menusByCategory.map((menu, i) => {
                                let menuType = menu && menu.groupCode && menu.groupCode.menuType ? menu.groupCode.menuType : null
                                let menus = menu && menu.menus ? menu.menus : []
                                return (
                                    <React.Fragment>
                                        {i !== 0 && (
                                            <hr className="my-6 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                        )}
                                        <div className="flex justify-between">
                                            <h1>{langEn ? menuType && menuType.nameEn ? menuType.nameEn : "" : menuType && menuType.nameTh ? menuType.nameTh : ""}</h1>
                                        </div>
                                        <div className="flex w-full justify-start py-6 allMenuFlex">
                                            {Array.isArray(menus) &&
                                                menus.length > 0 &&
                                                menus.map((data, i) => {
                                                    console.log("menus", data)
                                                    return (
                                                        // <div key={idx}>
                                                        //     <div className="mr-8 relative">
                                                        //         <div
                                                        //             onClick={() => !isActtiveEdit && this.onClickMenu(list)}
                                                        //             className="w-[80px] h-[80px] rounded-full bg-slate-600 mb-2 flex justify-center items-center text-4xl text-white hover:cursor-pointer"
                                                        //         >
                                                        //            <Image src={`${CORE_API_ENDPOINT}/image/menu/${list.id}`} />
                                                        //         </div>
                                                        //         <div className="text-center">{langEn ? list.nameEn : list.nameTh}</div>
                                                        //         {isActtiveEdit && (
                                                        //             <Icon
                                                        //                 name="plus"
                                                        //                 className="absolute top-0 right-0 bg-white border-2 border-slate-700 text-slate-700 cursor-pointer"
                                                        //                 circular
                                                        //                 onClick={() => this.addFavMenu(list, idx)}
                                                        //             ></Icon>
                                                        //         )}
                                                        //     </div>
                                                        // </div>
                                                        <IconButtonMenu
                                                            isActtiveEdit={isActtiveEdit}
                                                            index={i}
                                                            onClickMenu={this.onClickMenu}
                                                            data={data}
                                                            onClickIcon={this.addFavMenu}
                                                            create={true}
                                                        />
                                                    )
                                                })}
                                        </div>
                                    </React.Fragment>
                                )
                            })}
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
AllMenu.defaultProps = {
    changeDefault: () => console.error("no function"),
    changeMenuFav: () => console.error("no function"),
    allManuData: () => [],
    defaultMenuData: () => [],
    addFavMenu: () => console.error("no function"),
    delFavMenu: () => console.error("no function"),
    resetFavMenu: () => console.error("no function"),
    onClickMenu: () => console.error("no function"),
    isAdminMenu: false
}
export default translate(AllMenu)
