/* eslint-disable jsx-a11y/alt-text */
import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { checkArrayAlready } from '../../../../constant'
import { getLanguage } from 'react-switch-lang'
import { REQUEST_STATE } from '../../../../redux/types'
import dayjs from 'dayjs'
class UserDetail extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            isSetSocial: true,
            userListData: []
        }
    }
    getImageUser = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${id}`
        // console.log(imageUrl);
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
        const { userList } = this.props
        this.setState({ userListData: userList, isSetSocial: false })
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
        console.log('datadatadatadata', data)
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
    genDateWorking = (startDate) => {
        let year = dayjs(startDate).year()
        if (year && year !== 1900) {
            let isEngLish = getLanguage() === 'en'
            const diffInDays = dayjs().diff(dayjs(startDate), 'day')
            const diffInYears = Math.floor(diffInDays / 365)
            const remainingDays = diffInDays % 365
            const diffInMonths = Math.floor(remainingDays / 30)
            const remainingDaysInMonth = remainingDays % 30
            const textYear = isEngLish ? 'year' : 'ปี'
            const textMonths = isEngLish ? 'month' : 'เดือน'
            const textDays = isEngLish ? 'day' : 'วัน'
            let formattedDiff = ''

            if (diffInYears > 0) {
                formattedDiff += `${diffInYears} ${textYear}${isEngLish && diffInYears !== 1 ? 's' : ''} `
            }

            if (diffInMonths > 0) {
                formattedDiff += `${diffInMonths} ${textMonths}${isEngLish && diffInMonths !== 1 ? 's' : ''} `
            }

            if (remainingDaysInMonth > 0) {
                formattedDiff += `${remainingDaysInMonth} ${textDays}${isEngLish && remainingDaysInMonth !== 1 ? 's' : ''} `
            }

            return formattedDiff.trim()
        } else {
            return '-'
        }
    }
    filterSocial = (id, userSocials) => {
        let result = userSocials.some((e) => e.socialId === id)
        return !result ? 'grayscale opacity-50 ' : 'cursor-pointer'
    }
    renderSocial = (data) => {
        const { socials } = this.props
        if (socials !== REQUEST_STATE && checkArrayAlready(socials)) {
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
    // socials
    render() {
        const { isSetSocial } = this.state
        const { t, userDetail } = this.props
        if (isSetSocial) this.setDefaultSocial()
        let isEnglish = getLanguage() === 'en'
        const fullName = isEnglish ? `${userDetail.firstNameEN} ${userDetail.lastNameEN}` : `${userDetail.firstNameTH} ${userDetail.lastNameTH}`
        const team = userDetail.team ? (isEnglish ? userDetail.team.nameEn : userDetail.team.nameTh) : ''
        console.log('userDetail', userDetail)
        return (
            <Fragment>
                <div className="w-full relative">
                    <div className="flex flex-col lg:flex-row">
                        <div className="w-full lg:w-[50%]  flex flex-col justify-center items-center relative p-6">
                            <div className="h-[200px] w-[200px] flex items-center justify-center rounded-full relative">
                                <img className="h-full w-full  rounded-full object-cover drop-shadow-md" src={userDetail.userImage} alt="" />
                            </div>
                        </div>
                        <div className="w-full lg:w-[50%] flex flex-col justify-center p-6 pl-8">
                            <p className="text-3xl font-bold text-navy-700 truncate mb-2">
                                {fullName} {userDetail && userDetail.nickname ? `(${userDetail.nickname})` : ''}
                            </p>
                            {/* <p className="text-2xl font-normal text-gray-600 truncate mb-2">{`${userDetail.email}`}</p> */}
                            <p className="text-2xl font-normal truncate mb-2 text-blue-500">{`${
                                userDetail.job && userDetail.job ? (isEnglish ? userDetail.job.nameEn : userDetail.job.nameTh) : ''
                            }`}</p>
                            <br/>
                            <br/>
                            <p className="text-2xl font-normal text-gray-600 truncate mb-2">{team}</p>
                            <p className="text-2xl font-normal text-navy-700 truncate mb-2">{`${t('user.empId')} : ${userDetail.empId}`}</p>
                            {/* <p className="text-2xl font-normal text-navy-700 truncate mb-2">{`${t('user.startWorkingDate')} : ${
                                userDetail.startWorkingDate && dayjs(userDetail.startWorkingDate).year() != 1900
                                    ? dayjs(userDetail.startWorkingDate).format('DD/MM/YYYY')
                                    : '-'
                            }`}</p>
                            <p className="text-2xl font-normal text-navy-700 truncate">{`${t('userProfile.dayWorking')} : ${this.genDateWorking(
                                userDetail.startWorkingDate
                            )}`}</p> */}
                        </div>
                    </div>
                    <div className="flex flex-col lg:flex-row">
                        <div className="w-full lg:w-[50%]  flex flex-col justify-center items-center relative p-6">
                            <p className="text-2xl font-normal text-navy-700 truncate flex-1">
                                {userDetail.profileTitle ? userDetail.profileTitle : ''}
                            </p>
                        </div>
                        <div className="flex items-center justify-center mt-4 px-6">{this.renderSocial(userDetail)}</div>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(UserDetail)
