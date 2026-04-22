import React from 'react'
import IconButtonMenu from './_iconButtonMenu'
// import { Menu } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'

class FavMenu extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            activeItem: 'favorite'
        }
    }
    openModalManageMenu = () => {
        this.props.openModalManageMenu()
    }
    findFirstText = (text) => {
        const firstChar = text.charAt(0)
        return firstChar.toUpperCase()
    }
    onClickMenu = (menu) => {
        this.props.onClickMenu(menu)
    }
    handleItemClick = (menu) => {
        this.setState({ activeItem: menu })
    }
    renderMenu = (datas, isFavMenu = false) => {
        return (
            <React.Fragment>
                {Array.isArray(datas) &&
                    datas.length > 0 &&
                    datas.map((menu, i) => {
                        return (
                            // <div key={i}>
                            //     <div className="mr-8 cursor-pointer transition-transform hover:scale-110 ">
                            //         <div
                            //             onClick={() => this.onClickMenu(menu)}
                            //             className="w-[80px] h-[80px] rounded-full bg-slate-600 mb-2 flex justify-center items-center text-4xl text-white"
                            //         >
                            //             {this.findFirstText(menu.nameEn)}
                            //         </div>
                            //         <div className="text-center">{menu.nameEn}</div>
                            //     </div>
                            // </div>
                            <IconButtonMenu
                                // isActtiveEdit={isActtiveEdit}
                                index={i}
                                key={i}
                                onClickMenu={this.onClickMenu}
                                data={menu}
                                // onClickIcon={this.delFavMenu}
                                create={false}
                                isFavMenu={isFavMenu}
                            />
                        )
                    })}
                <IconButtonMenu
                    // isActtiveEdit={isActtiveEdit}
                    // index={i}
                    onClickMenu={this.openModalManageMenu}
                    // data={menu}
                    // onClickIcon={this.delFavMenu}
                    // create={false}
                    isSeeMore={true}
                />
            </React.Fragment>
        )
    }
    render() {
        const { t, defaultMenuData, defaultMenuDataSortByPositions } = this.props
        const { activeItem } = this.state
        let favMenu = defaultMenuData
        return (
            <React.Fragment>
                <div className="flex justify-between">
                    <div className="flex justify-between">
                        <div className="flex mb-2">
                            <div
                                className={`cursor-pointer   hover:bg-slate-700 text-white font-bold py-2 px-4 rounded mr-2 ${
                                    activeItem === 'favorite' ? 'bg-slate-500' : 'text-slate-500'
                                }`}
                                onClick={() => this.handleItemClick('favorite')}
                            >
                                {t('common.favorite')}
                            </div>
                            <div
                                className={`cursor-pointer   hover:bg-slate-700 text-white font-bold py-2 px-4 rounded mr-2 ${
                                    activeItem === 'default' ? 'bg-slate-500' : 'text-slate-500'
                                }`}
                                onClick={() => this.handleItemClick('default')}
                            >
                                {t('common.default')}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex w-full justify-start py-6 allMenuFlex">
                    {activeItem === 'favorite' && this.renderMenu(favMenu, true)}
                    {activeItem === 'default' && this.renderMenu(defaultMenuDataSortByPositions, true)}
                </div>
            </React.Fragment>
        )
    }
}

export default translate(FavMenu)
