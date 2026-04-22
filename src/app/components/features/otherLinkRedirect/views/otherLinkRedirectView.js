import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { Image, Input } from 'semantic-ui-react'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { checkArrayAlready, checkEqualRequestState } from '../../../../constant'
class OtherLinkRedirectView extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            defaultOtherLink:
                !checkEqualRequestState(this.props.allOtherLink) && checkArrayAlready(this.props.allOtherLink) ? this.props.allOtherLink : [],
            otherLinkList:
                !checkEqualRequestState(this.props.allOtherLink) && checkArrayAlready(this.props.allOtherLink) ? this.props.allOtherLink : [],
            searchText: ''
        }
    }
    onClickSelectOtherLink = (data) => {
        this.props.onClickSelectOtherLink(data.redirectUrl)
    }
    toLowerCaseText = (text) => {
        return text.toLowerCase()
    }
    onSearchOtherLinkList = (event) => {
        const { value } = event.target
        const { defaultOtherLink } = this.state
        let textValue = this.toLowerCaseText(value)
        const filterOtherLink = defaultOtherLink.filter(
            (val) => this.toLowerCaseText(val.nameEn).includes(textValue) || this.toLowerCaseText(val.nameTh).includes(textValue)
        )
        this.setState({ otherLinkList: filterOtherLink, searchText: value })
    }
    render() {
        const { t, isEnglish } = this.props
        const { otherLinkList, searchText } = this.state
        // let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${userId}`;
        return (
            <Fragment>
                <div className="w-full ">
                    <h1 className="text-center font-semibold  mb-6">{`${t('menu.otherLink')}`}</h1>
                    <div className="flex justify-end pr-4 mb-4">
                        <Input
                            icon="search"
                            placeholder={`${t('common.search')}`}
                            onChange={this.onSearchOtherLinkList}
                            name={'searchText'}
                            value={searchText}
                            autoComplete="off"
                        />
                    </div>
                    <div className="flex flex-wrap justify-start">
                        {checkArrayAlready(otherLinkList) ? (
                            otherLinkList.map((val, i) => {
                                return (
                                    <div className="w-[50%] lg:w-[25%] p-4">
                                        <div className=" relative flex flex-col items-center rounded-md w-full mx-auto p-4 ">
                                            <div
                                                onClick={() => this.onClickSelectOtherLink(val)}
                                                className="w-[60px] h-[60px] lg:w-[100px] lg:h-[100px] hover:cursor-pointer transition-transform hover:scale-105 rounded-full bg-[#cecece57] mb-2 flex justify-center items-center text-4xl text-white  border-2 border-[#d6d6d6]"
                                            >
                                                <Image
                                                    src={`${CORE_API_ENDPOINT}/image/linkOtherApp/${val.id}`}
                                                    className="!max-w-[20px] lg:!max-w-[60px]"
                                                />
                                            </div>
                                            {isEnglish ? val.nameEn : val.nameTh}
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p className="text-center text-gray-400 py-6 w-full">{t('share.noData')}</p>
                        )}
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(OtherLinkRedirectView)
