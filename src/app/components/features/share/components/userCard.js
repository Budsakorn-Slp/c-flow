/* eslint-disable jsx-a11y/alt-text */
import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { checkArrayAlready } from '../../../../constant'
import { getLanguage } from 'react-switch-lang'
import { REQUEST_STATE } from '../../../../redux/types'
import UserDetail from './userDetail'
import { Modal, Transition } from 'semantic-ui-react'
class UserCard extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            isSetSocial: true,
            userListData: [],
            modalUserDetail: false,
            userDetail: {},
            userListDefault: checkArrayAlready(this.props.users) ? this.props.users : []
        }
    }
    getImageUser = (id, i) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${id}`
        let updatedUserList = [...this.state.userListDefault]
        if (!updatedUserList[i].userImage) {
            updatedUserList[i].userImage = imageUrl
            this.setState({ userListDefault: updatedUserList })
        }
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg'
    }
    callImageSocial = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/social/${id}`
        return imageUrl
    }
    redirectSocial = (userSocial, social, data) => {
        if (social.name === 'Email' && data.email) {
            window.location.href = `mailto:${data.email}`
        } else if (social.name === 'Tel' && data.mobile && data.isShowMobile) {
            window.location.href = `tel:${data.mobile}`
        } else if (checkArrayAlready(userSocial)) {
            userSocial.map((val) => {
                if (val.socialId === social.id) {
                    let url =
                        val.social.refUrl.includes('https://') || val.social.refUrl.includes('http://')
                            ? val.social.refUrl + '/' + val.textId
                            : 'http://' + val.social.refUrl + '/' + val.textId
                    window.open(url, '_blank')
                }
                return val
            })
        }
    }
    setDefaultSocial = () => {
        const { userList, users } = this.props
        this.setState({ userListData: userList, userListDefault: checkArrayAlready(users) ? users : [], isSetSocial: false })
    }
    checkHasSocial = (userSocial, social, data) => {
        if ((social.name === 'Email' && data.email) || (social.name === 'Tel' && data.mobile && data.isShowMobile)) {
            return 'transition-transform hover:scale-110 cursor-pointer  hover:drop-shadow'
        } else if (checkArrayAlready(userSocial)) {
            const matchingSocial = userSocial.find((val) => val.socialId === social.id)
            if (matchingSocial) {
                return 'transition-transform hover:scale-110 cursor-pointer  hover:drop-shadow'
            } else {
                return 'cursor-not-allowed grayscale'
            }
        } else {
            return 'cursor-not-allowed grayscale'
        }
    }
    renderSocial = (data) => {
        const { socials } = this.props
        if (socials !== REQUEST_STATE) {
            return (
                <div className="flex justify-center flex-wrap">
                    {socials.map((s, idx) => {
                        return (
                            <div
                                key={idx}
                                className={`${this.checkHasSocial(data.socials, s, data)} h-16 mx-2`}
                                onClick={() => this.redirectSocial(data.socials, s, data)}
                            >
                                <div className="relative">
                                    <img src={this.callImageSocial(s.id)} className={`w-10 h-10 rounded-xl bg-cover `} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            )
        }
    }
    getImageTeam = (teamID) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/team/logo/${teamID}`
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg'
    }
    selectUser = (data) => {
        this.setState({ userDetail: data }, () => {
            this.setState({ modalUserDetail: true })
        })
    }
    onCloseUserDetail = () => {
        this.setState({ modalUserDetail: false })
    }
    render() {
        const { isSetSocial, modalUserDetail, userListDefault, userDetail } = this.state
        const { t, isShowDepartment, socials } = this.props
        if (isSetSocial) this.setDefaultSocial()
        let isEnglish = getLanguage() === 'en'
        return (
            <Fragment>
                <div className="w-full ">
                    <div className="flex flex-wrap justify-start">
                        {Array.isArray(userListDefault) &&
                            userListDefault.length > 0 &&
                            userListDefault.map((val, i) => {
                                return (
                                    <div className="w-full sm:w-1/2 lg:w-[25%]  p-4 pt-0 pb-8 relative " key={i}>
                                        <div className="border border-gray-200 rounded-md shadow relative user-card-template bg-clip-border drop-shadow-md">
                                            <div
                                                className=" relative flex flex-col items-center rounded-md w-full mx-auto p-4 "
                                                onClick={() => this.selectUser(val)}
                                            >
                                                <div className="relative w-full flex flex-col items-center">
                                                    <p className="text-lg font-bold text-navy-700 px-2 py-1 rounded-lg ">{`${t('userList.empId')} : ${
                                                        val.empId
                                                    }`}</p>
                                                    <div className="flex h-[87px] w-[87px] items-center justify-center rounded-full border-[4px] border-white bg-gray-300 z-50">
                                                        <img
                                                            className="h-full w-full rounded-full object-cover user-card-image "
                                                            src={this.getImageUser(val.id, i)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex flex-col items-center max-w-full">
                                                    <h4 className="text-2xl font-bold text-navy-700 truncate max-w-full">
                                                        {`${isEnglish ? val.fullNameEN : val.fullNameTH} ${
                                                            val.nickname ? `(${val.nickname})` : ''
                                                        }`}
                                                    </h4>
                                                    <p className="text-base font-normal text-gray-600 truncate max-w-full">{`${val.email}`}</p>
                                                    {isShowDepartment && (
                                                        <div className="flex justify-center items-center">
                                                            {/* <img
                                                                className="h-[20%] w-[20%] object-contain rounded-md absolute right-1 bottom-1 opacity-25 z-10"
                                                                src={this.getImageTeam(val.team && val.team.id)}
                                                            /> */}
                                                            <div>
                                                                {isEnglish ? (val.team ? val.team.nameEn : '') : val.team ? val.team.nameTh : ''}
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="mt-5 mb-2 text-xl font-bold tracking-tight text-gray-500 text-center truncate h-[20px] w-full ">{`${
                                                        val.profileTitle ? val.profileTitle : ''
                                                    }`}</div>
                                                </div>
                                            </div>
                                            <div className="p-5 pt-0 w-full ">
                                                <div className="flex items-center justify-center mt-4 ">{this.renderSocial(val)}</div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                    </div>
                </div>
                <Transition.Group animation={'fade down'} duration={500}>
                    <Modal onClose={this.onCloseUserDetail} open={modalUserDetail} closeIcon>
                        <UserDetail userDetail={userDetail} socials={socials} />
                    </Modal>
                </Transition.Group>
            </Fragment>
        )
    }
}

export default translate(UserCard)
