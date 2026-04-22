import React from 'react'
import { getLanguage, translate } from 'react-switch-lang'
import { Icon, Image, Popup } from 'semantic-ui-react'
import { CORE_API_ENDPOINT } from '../../../../../lib'

class IconButtonMenu extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }
    convertTitle = (isEng, data) => {
        // const { isSeeMore } = this.props
        if (isEng) {
            return data ? (data.nameEn ? data.nameEn : '-') : '-'
        } else {
            return data ? (data.nameTh ? data.nameTh : '-') : '-'
        }
    }
    render() {
        const { t, isActtiveEdit, index, onClickMenu, data, onClickIcon, create, isSeeMore, isFavMenu } = this.props
        const langEn = getLanguage() === 'en'
        const nameSeeMore = t('common.seeMore')
        return (
            <React.Fragment>
                <Popup
                    key={index}
                    style={{ zIndex: '9999' }}
                    trigger={
                        <div>
                            <div className="mr-8 relative iconMenu">
                                <div
                                    onClick={() => !isActtiveEdit && onClickMenu(data)}
                                    className="w-[45px] h-[45px] lg:w-[100px] lg:h-[100px] rounded-full bg-[#cecece57] mb-2 flex justify-center items-center text-4xl text-white  hover:cursor-pointer border-2 border-[#d6d6d6] "
                                >
                                    {/* {firstTextUpperCase(data.nameEn)} */}
                                    {isSeeMore ? (
                                        <Image src={'/assets/images/seemore_color.png'} className="!max-w-[20px] lg:!max-w-[40px]" />
                                    ) : (
                                        <Image
                                            // src={`${CORE_API_ENDPOINT}/image/menu/${data.id}`}
                                            src={`${CORE_API_ENDPOINT}/image/menu/${isFavMenu ? data.menuId : data.id}`}
                                            className="!max-w-[20px] lg:!max-w-[60px]"
                                        />
                                    )}
                                </div>

                                <div className="text-center charLimit">
                                    {isSeeMore
                                        ? nameSeeMore
                                        : langEn
                                        ? data
                                            ? data.nameEn
                                            : data.menu && data.menu.nameEn
                                            ? data.menu.nameEn
                                            : '-'
                                        : data && data.nameTh
                                        ? data.nameTh
                                        : data.menu && data.menu.nameTh
                                        ? data.menu.nameTh
                                        : '-'}
                                </div>
                                {isActtiveEdit &&
                                    (create ? (
                                        <Icon
                                            name="plus"
                                            className="absolute top-0 right-0 bg-white border-2 border-slate-700 text-slate-700 cursor-pointer"
                                            circular
                                            onClick={() => onClickIcon(data, index)}
                                        ></Icon>
                                    ) : (
                                        <Icon
                                            name="minus"
                                            className="absolute top-0 right-0 bg-white border-2 border-red-700 text-red-700 cursor-pointer"
                                            circular
                                            onClick={() => onClickIcon(data, index)}
                                        ></Icon>
                                    ))}
                            </div>
                        </div>
                    }
                    content={`${this.convertTitle(langEn, data)}`}
                    basic
                />
            </React.Fragment>
        )
    }
}

IconButtonMenu.DefaultProps = {
    isActtiveEdit: false,
    index: 0,
    onClickMenu: () => console.error('not function'),
    delFavMenu: () => console.error('not function'),
    data: {},
    create: false,
    isSeeMore: false,
    isFavMenu: false
}
export default translate(IconButtonMenu)
