/* eslint-disable jsx-a11y/alt-text */
import React from 'react'
import { t } from 'react-switch-lang'
import { checkArrayAlready, checkEqualRequestState, formatDateYYYYMMDDConvert } from '../../../../constant'

class Exchange extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            dateSelect: '',
            setDefault: true,
            exchangeItems: []
        }
    }
    selectItem = (items, date) => {
        let array = items
        this.setState({ exchangeItems: array, dateSelect: date })
    }
    setDefaulData = () => {
        if (checkArrayAlready(this.props.ExchangeDatas) && !checkEqualRequestState(this.props.ExchangeDatas)) {
            let selected = this.props.ExchangeDatas[0].YYYYMMDD
            this.selectItem(this.props.ExchangeDatas[0].datas)
            this.setState({ dateSelect: selected, setDefault: false })
        }
    }
    render() {
        let ExchangeDatas = this.props.ExchangeDatas
        let date = this.state.dateSelect
        // let isEnglish = this.state.isEnglish
        let exchangeItems = this.state.exchangeItems
        if (this.state.setDefault) this.setDefaulData()
        // let isTH = getLanguage() === 'th'
        return (
            <React.Fragment>
                <div className="wrapper-fuel-main rounded-md p-2 opacityGrayBg h-full  ">
                    <div className='flex flex-col lg:flex-row justify-start lg:justify-between'>
                        <h1 className="lg:text-center mb-2 text-3xl font-semibold">{t('master.exchange')}</h1>
                        <div className="flex mb-2">
                            {checkArrayAlready(ExchangeDatas)
                                ? ExchangeDatas.map((item, i) => {
                                      return (
                                          <div className="" key={i}>
                                              <div
                                                  className={`cursor-pointer   hover:bg-slate-700 text-white font-bold py-2 px-4 rounded mr-2 ${
                                                      date === item.YYYYMMDD ? 'bg-slate-500' : 'text-slate-500'
                                                  }`}
                                                  onClick={() => this.selectItem(item.datas, item.YYYYMMDD)}
                                              >
                                                  {formatDateYYYYMMDDConvert(item.YYYYMMDD)}
                                              </div>
                                          </div>
                                      )
                                  })
                                : ''}
                        </div>
                    </div>
                    <div className="mt-2">
                        <div className=" flex flex-nowrap overflow-x-auto  ">
                            {checkArrayAlready(exchangeItems) ? (
                                exchangeItems.map((item, i) => {
                                    return (
                                        <div className="p-4 bg-white bg-opacity-50   min-w-[200px] mr-2 max-w-[200px] rounded-md" key={i}>
                                            <div className="w-full">
                                                <div className="w-full flex items-center justify-between">
                                                    <div className="w-[20%]">
                                                        <img src={item.flagPath} className="w-20 mr-2" />
                                                    </div>
                                                    <div className="w-[78%] pl-2">
                                                        <div className="font-semibold">{item.currencyId}</div>
                                                        <div className="truncate">{item.countryName}</div>
                                                    </div>
                                                </div>
                                                <div className="flex-1 flex items-center justify-between mt-2">
                                                    <div>{t('master.buyingSight')} : </div>
                                                    <div>{item.buyingSight}</div>
                                                </div>
                                                <div className="flex-1 flex items-center justify-between">
                                                    <div>{t('master.buyingTransfer')} : </div>
                                                    <div>{item.buyingTransfer}</div>
                                                </div>
                                                <div className="flex-1 flex items-center justify-between">
                                                    <div>{t('master.selling')} : </div>
                                                    <div>{item.selling}</div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            ) : (
                                <h1 className=" text-gray-300 text-center py-3 w-full">{t('master.noData')}</h1>
                            )}
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

Exchange.default = {}
export default Exchange
