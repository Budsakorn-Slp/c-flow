import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { Modal, Transition } from 'semantic-ui-react'
import FavMenu from '../../share/menu/favMenu'
import AllMenu from '../../share/menu/allMenu'
import AnnounceCard from '../../share/components/announceCard'
import OilPriceCard from '../../share/components/oilPrice'
import Exchange from '../../share/components/exchange'
import { checkArrayAlready, checkEqualRequestState } from '../../../../constant'
import { getLanguage } from 'react-switch-lang'
class Home extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            oilPrice: []
        }
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true })
    }
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false })
    }
    changeDefault = () => {
        this.props.changeMenuFav('default')
    }
    changeMenuFav = () => {
        this.props.changeMenuFav('favorite')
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
    onClickAnnouncement = (id) => {
        this.props.onClickAnnouncement(id)
    }
    render() {
        const { modalManageMenu } = this.state
        const { t, allManuData, defaultMenuData, masterPageData, defaultMenuDataSortByPositions } = this.props
        let isEnglish = getLanguage() === 'en'
        console.log('defaultMenuData', defaultMenuData)
        return (
            <Fragment>
                <div className="w-full h-full">
                    <div className="flex justify-between h-full w-full">
                        <div className="flex-col lg:flex-row flex justify-between w-full">
                            <div className="w-fill lg:w-[59%] lg:min-h-full flex flex-col justify-between mb-6 lg:mb-0">
                                <div className="rounded-md p-2 opacityGrayBg mb-6 ">
                                    <FavMenu
                                        onClickMenu={this.onClickMenu}
                                        openModalManageMenu={this.openModalManageMenu}
                                        defaultMenuData={defaultMenuData}
                                        defaultMenuDataSortByPositions={defaultMenuDataSortByPositions}
                                    />
                                </div>
                                {/* <h1 className="rounded-md p-2 opacityGrayBg mb-6 text-gray-300 h-[80%]">OKR is coming soon...</h1> */}
                                <div className=" overflow-auto opacityGrayBg   rounded-md flex-1 ">
                                    <div className="p-2  max-h-[100%] h-full min-h-[100%] flex items-center justify-center">
                                        {/* <h1 className="text-center text-gray-300">Announce is coming soon...</h1> */}
                                        <h1 className="text-center text-gray-300">OKR is coming soon...</h1>
                                        {/* <AnnounceCard /> */}
                                    </div>
                                </div>
                            </div>
                            <div className="w-full lg:w-[40%] h-[calc(100vh-125px)] min-h-full flex flex-col justify-between">
                                <div className="max-h-[49%]  min-h-[49%] overflow-auto opacityGrayBg   rounded-md ">
                                    <div className="p-2  max-h-[100%]  min-h-[100%] h-full flex flex-col justify-between ">
                                        <h1 className="pb-2 text-3xl  flex-1 font-semibold">{t('master.announcements')}</h1>
                                        <div className="flex items-center h-[90%]">
                                            {masterPageData &&
                                            !checkEqualRequestState(masterPageData) &&
                                            checkArrayAlready(masterPageData.announcements) ? (
                                                <div className="flex flex-row h-full ">
                                                    {masterPageData.announcements.map((val, i) => {
                                                        return (
                                                            <React.Fragment>
                                                                <AnnounceCard
                                                                    data={val}
                                                                    isEnglish={isEnglish}
                                                                    onClickAnnouncement={this.onClickAnnouncement}
                                                                />
                                                            </React.Fragment>
                                                        )
                                                    })}
                                                </div>
                                            ) : (
                                                <h1 className="text-center text-gray-300">{t('share.noData')}</h1>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 overflow-auto min-h-[24%] max-h-[24%] ">
                                    <OilPriceCard
                                        oilPrice={masterPageData && !checkEqualRequestState(masterPageData) ? masterPageData.oilPriceDatas : []}
                                    />
                                </div>
                                <div className="overflow-auto flex-1  min-h-[24%] max-h-[24%] ">
                                    <Exchange
                                        ExchangeDatas={masterPageData && !checkEqualRequestState(masterPageData) ? masterPageData.exchangeDatas : []}
                                        isEnglish={isEnglish}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Transition visible={modalManageMenu} animation="scale" duration={500}>
                    <Modal Modal onClose={this.closeModalManageMenu} open={modalManageMenu} closeOnDimmerClick={false} closeIcon>
                        <div className="py-2 px-12">
                            <AllMenu
                                changeDefault={this.changeDefault}
                                changeMenuFav={this.changeMenuFav}
                                allManuData={allManuData}
                                defaultMenuData={defaultMenuData}
                                addFavMenu={this.addFavMenu}
                                delFavMenu={this.delFavMenu}
                                resetFavMenu={this.resetFavMenu}
                                onClickMenu={this.onClickMenu}
                                defaultFavMenu={this.props.defaultFavMenu}
                            />
                        </div>
                    </Modal>
                </Transition>
            </Fragment>
        )
    }
}

export default translate(Home)
