/* eslint-disable jsx-a11y/alt-text */
import React from 'react'
import { t } from 'react-switch-lang'
import { checkArrayAlready } from '../../../../constant'
import dayjs from 'dayjs'
class OilPriceCard extends React.Component {
    constructor(props) {
        super(props)

        this.state = {}
    }
    setDateUpdate = (datas) => {
        const today = dayjs()
        const updateDateArray = datas.filter((val) => val.priceDate).map((val) => val.priceDate)

        updateDateArray.sort((a, b) => dayjs(a).diff(today) - dayjs(b).diff(today))
        return dayjs(updateDateArray[0]).format('DD/MM/YYYY, HH:mm')
    }
    render() {
        let oilPrice = this.props.oilPrice && checkArrayAlready(this.props.oilPrice.datas) ? this.props.oilPrice.datas : []
        Array.isArray(oilPrice) &&
            oilPrice.length > 0 &&
            oilPrice.sort((a, b) => {
                return a.ordering - b.ordering
            })
        return (
            <React.Fragment>
                <div
                    className={`wrapper-fuel-main  rounded-md p-2 opacityGrayBg h-full flex flex-col ${
                        checkArrayAlready(oilPrice) ? 'justify-between' : ''
                    }`}
                >
                    <div className="flex lg:justify-between items-start lg:items-center px-2 flex-col lg:flex-row justify-start">
                        <div className="flex justify-start items-center ">
                            <img src={'/assets/images/pttLogo.png'} className="rounded-sm w-10" />
                            <div>
                                <h1 className=" text-3xl font-semibold">{t('master.oilPrice')}</h1>
                                <h1 className=" text-xl font-semibold">{t('master.detailOilPriceTitle')}</h1>
                            </div>
                        </div>
                        <h1 className="text-xl">{checkArrayAlready(oilPrice) && `${t('master.updateDate')} : ${this.setDateUpdate(oilPrice)}`}</h1>
                    </div>
                    <div className={`flex items-center ${checkArrayAlready(oilPrice) ? 'my-auto h-full' : ''}`}>
                        <div className="flex w-full flex-wrap items-center">
                            {checkArrayAlready(oilPrice) ? (
                                oilPrice.slice(0, 10).map((item, i) => {
                                    return (
                                        <div className="w-[20%] flex items-center p-1 flex-col" key={i}>
                                            <img src={item.image} className="rounded-sm w-[80%]" />
                                            <p className="truncate text-xl">{item.price}</p>
                                        </div>
                                    )
                                })
                            ) : (
                                <h1 className=" text-gray-300 mx-auto ">{t('master.noData')}</h1>
                            )}
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

OilPriceCard.default = {}
export default OilPriceCard
