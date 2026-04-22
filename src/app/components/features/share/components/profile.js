/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable array-callback-return */
import React from 'react'
import { t } from 'react-switch-lang'
import { Modal, Input, Grid, Dropdown, Transition, Popup, Checkbox } from 'semantic-ui-react'
import dayjs from 'dayjs'
import UploadFileModal from '../modal/uploadFileModal'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import 'react-datepicker/dist/react-datepicker.css'
import { mdiSync, mdiSquareEditOutline, mdiCheck, mdiClose, mdiPhone, mdiPhoneClassic } from '@mdi/js'
import { getLanguage } from 'react-switch-lang'
import { Radio } from 'semantic-ui-react'
class ProfileUser extends React.Component {
    constructor(props) {
        super(props)
        let d = new Date(),
            start = d.getDate()

        this.state = {
            userInfoMockup: {},
            updateInfo: {
                firstNameEN: ''
            },
            isSetDataUpdate: true,
            isEditInfo: false,
            firstNameEN: '',
            firstNameTH: '',
            lastNameEN: '',
            lastNameTH: '',
            tel: '',
            ext: '',
            gender: '',
            mobile: '',
            profileTitle: '',
            nickname: '',
            userImage: '',
            isOpenModalUpload: false,
            modalUpdateSocial: false,
            modalDelegate: false,
            allSocialData: [],
            socialTextId: '',
            socialTitle: '',
            socialName: '',
            socialId: null,
            profileImage: '',
            allUser: [],
            delegatePerson: '',
            expireDateDelegate: '',
            isShowMobile: false,
            startDate: new Date().setDate(start),
            genderList: [
                {
                    nameTh: 'ชาย',
                    nameEn: 'Male',
                    code: 'M'
                },
                {
                    nameTh: 'หญิง',
                    nameEn: 'Female',
                    code: 'F'
                },
                // {
                //     nameTh: 'ไม่ระบุ',
                //     nameEn: 'Not specified',
                //     code: 'N'
                // },
                {
                    nameTh: 'อื่นๆ',
                    nameEn: 'Other',
                    code: 'O'
                }
            ]
        }
    }
    defaultData = () => {
        const { userInfo, imageUrl, allSocial, userImg, allUser } = this.props
        let array = allUser
        array.map((element) => {
            element.key = element.id
            element.text = element.fullNameTH
            element.value = element.id
        })
        if (userInfo.delegateUserId) {
            let delegatePerson = array.filter((e) => e.id === userInfo.delegateUserId.id)
            this.setState({ delegatePerson: delegatePerson[0] ? delegatePerson[0].id : '' })
        }
        // delegatePerson
        this.setState({
            firstNameEN: userInfo ? userInfo.firstNameEN : '',
            firstNameTH: userInfo ? userInfo.firstNameTH : '',
            lastNameEN: userInfo ? userInfo.lastNameEN : '',
            lastNameTH: userInfo ? userInfo.lastNameTH : '',
            ext: userInfo ? userInfo.ext : '',
            tel: userInfo ? userInfo.tel : '',
            mobile: userInfo ? userInfo.mobile : '',
            profileTitle: userInfo ? userInfo.profileTitle : '',
            nickname: userInfo ? userInfo.nickname : '',
            userImage: imageUrl,
            isSetDataUpdate: false,
            isOpenModalUpload: false,
            allSocialData: allSocial ? allSocial : [],
            profileImage: userImg,
            allUser: array,
            gender: userInfo ? userInfo.gender : '',
            isShowMobile: userInfo ? userInfo.isShowMobile : false
        })
    }
    extendUpdate = () => {
        this.setState({ isEditInfo: !this.state.isEditInfo })
    }
    onChange = (event) => {
        const name = event.target.name
        const value = event.target.value
        this.setState({ [name]: value })
    }
    onChangeGender = (code) => {
        this.setState({ gender: code })
    }
    onChangeDropdown = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    submitUpdate = (type) => {
        let isInfo = type === 'info'
        const {
            firstNameEN,
            firstNameTH,
            lastNameEN,
            lastNameTH,
            tel,
            mobile,
            profileTitle,
            nickname,
            expireDateDelegate,
            delegatePerson,
            gender,
            isShowMobile,
            ext
        } = this.state
        let body = {
            firstNameEN: firstNameEN,
            firstNameTH: firstNameTH,
            lastNameEN: lastNameEN,
            lastNameTH: lastNameTH,
            tel: tel,
            ext: ext ? ext : null,
            mobile: mobile,
            profileTitle: profileTitle,
            nickname: nickname,
            delegateUserId: !isInfo ? delegatePerson : null,
            delegateExpireDate: !isInfo ? expireDateDelegate : null,
            gender: gender,
            isShowMobile: isShowMobile
        }
        console.log('body', body)
        this.props.submitUpdate(body)
        this.setState({ modalDelegate: false, modalUpdateUser: false })
    }
    onSetFile = (files) => {
        if (files) {
            let file = files.base64
            let body = {
                base64: file
            }
            this.setState({ userImage: file })
            this.props.uploadProfile(body)
        }
        this.setState({ isOpenModalUpload: false })
    }
    callImageSocial = (id) => {
        const { coreApi } = this.props
        let image = coreApi + '/image/social/' + id
        return image
    }
    filterSocial = (id, userSocials) => {
        let result = userSocials.some((e) => e.socialId === id)
        return !result ? 'grayscale opacity-50 ' : 'cursor-pointer'
    }
    redirectSocial = (id, userSocials) => {
        userSocials.filter((e) => {
            if (e.socialId === id) {
                console.log(e)
                let url =
                    e.social.refUrl.includes('https://') || e.social.refUrl.includes('http://')
                        ? e.social.refUrl + '/' + e.textId
                        : 'http://' + e.social.refUrl + '/' + e.textId
                window.open(url, '_blank')
            }
        })
    }
    closeModalUpdateSocial = () => {
        this.setState({ modalUpdateSocial: false, socialTextId: '', socialTitle: '' })
    }
    submitUpdateSocial = () => {
        const { socialId, socialTextId, socialTitle } = this.state
        let body = {
            socialId: socialId,
            textId: socialTextId,
            title: socialTitle
        }
        this.props.submitUpdateSocial(body)
        this.setState({ modalUpdateSocial: false })
    }
    openModalUpdateUser = () => {
        this.setState({ modalUpdateUser: true })
    }
    closeModalUpdateUser = () => {
        this.setState({ modalUpdateUser: false })
    }
    openModalDelegate = () => {
        this.setState({ modalDelegate: true })
    }
    closeModalDelegate = () => {
        this.setState({ modalDelegate: false })
    }
    openModalSocialUpdate = (data, userSocials) => {
        userSocials.filter((e) => {
            if (e && e.socialId === data.id) {
                this.setState({ socialTextId: e.textId, socialTitle: e.title })
            }
        })
        this.setState({ modalUpdateSocial: true, socialName: data.name, socialId: data.id })
    }
    handleClickIsMobile = (e, { checked }) => {
        this.setState({ isShowMobile: !this.state.isShowMobile })
    }
    genDateWoring = (startDate) => {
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
    }
    componentDidUpdate = (prevProps) => {
        const { profileImage } = this.state
        if (prevProps.userImg !== profileImage) {
            this.setState({ profileImage: prevProps.userImg })
        }
    }
    render() {
        const {
            expireDateDelegate,
            delegatePerson,
            allUser,
            modalDelegate,
            userInfoMockup,
            isSetDataUpdate,
            firstNameEN,
            firstNameTH,
            lastNameEN,
            lastNameTH,
            nickname,
            tel,
            mobile,
            profileTitle,
            isOpenModalUpload,
            allSocialData,
            modalUpdateSocial,
            socialTextId,
            socialTitle,
            socialName,
            profileImage,
            modalUpdateUser,
            genderList,
            gender,
            isShowMobile,
            ext
        } = this.state
        const { userInfo } = this.props
        let userInfoData = userInfo ? userInfo : userInfoMockup
        let isEngLish = getLanguage() === 'en' ? true : false
        if (isSetDataUpdate) {
            this.defaultData()
        }
        const fullName = isEngLish
            ? `${userInfoData.firstNameEN} ${userInfoData.lastNameEN}`
            : `${userInfoData.firstNameTH} ${userInfoData.lastNameTH}`

        const team = userInfoData.team ? (isEngLish ? userInfoData.team.nameEn : userInfoData.team.nameTh) : ''
        return (
            <React.Fragment>
                <div className="w-full">
                    <a
                        href="https://www.flaticon.com/free-icons/user"
                        rel="noreferrer"
                        target="_blank"
                        title="user icons"
                        className="absolute bottom-0 right-2"
                    >
                        User icons created by Freepik - Flaticon
                    </a>
                    <div className=" relative  rounded-[20px] w-full lg:w-[800px] mx-auto p-10 bg-white bg-clip-border shadow drop-shadow-md ">
                        <div className="flex flex-col lg:flex-row">
                            <div className="w-full lg:w-[50%]  flex flex-col justify-center items-center relative p-6">
                                <div className="h-[200px] w-[200px] flex items-center justify-center rounded-full relative">
                                    <img className="h-full w-full  rounded-full object-cover drop-shadow-md" src={profileImage} alt="" />
                                    <Popup
                                        trigger={
                                            <div
                                                onClick={() => this.setState({ isOpenModalUpload: true })}
                                                className="absolute flex justify-center items-center cursor-pointer  !w-16 !h-16 right-3 bottom-0  rounded-full bg-gray-200 border-2 border-white"
                                            >
                                                <Icon color="grey" path={mdiSync} size={2} />
                                            </div>
                                        }
                                        content={`${t('user.changeImage')}`}
                                        basic
                                    />
                                </div>
                            </div>
                            <div className="w-full lg:w-[50%] flex flex-col justify-center p-6 pl-8">
                                <p className="text-2xl font-bold text-navy-700 truncate mb-2">
                                    {fullName} {userInfoData && userInfoData.nickname ? `(${userInfoData.nickname})` : ''}
                                </p>
                                <p className="text-2xl font-normal text-gray-600 truncate mb-2">{`${userInfoData.email}`}</p>
                                <p className="text-2xl font-normal text-gray-600 truncate mb-2">{`${
                                    userInfoData.job && userInfoData.job ? (isEngLish ? userInfoData.job.nameEn : userInfoData.job.nameTh) : ''
                                }`}</p>
                                {/* <br/> */}
                                <p className="text-2xl font-normal text-gray-600 truncate mb-2">{team}</p>
                                <p className="text-2xl font-normal text-navy-700 truncate mb-2">{`${t('user.empId')} : ${userInfoData.empId}`}</p>
                                <p className="text-2xl font-normal text-navy-700 truncate mb-2">{`${t('user.startWorkingDate')} : ${dayjs(
                                    userInfoData.startWorkingDate
                                ).format('DD/MM/YYYY')}`}</p>
                                <p className="text-2xl font-normal text-navy-700 truncate">{`${t('userProfile.dayWorking')} : ${this.genDateWoring(
                                    userInfoData.startWorkingDate
                                )}`}</p>
                                {/* diff userInfoData.startWorkingDate with now */}
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row">
                            <div className="w-full lg:w-[50%]  flex flex-col justify-center items-center relative p-6">
                                <p className="text-2xl font-normal text-navy-700 truncate flex-1">
                                    {userInfoData.profileTitle ? userInfoData.profileTitle : ''}
                                </p>
                            </div>
                            <div className="w-full lg:w-[50%] flex flex-col justify-center p-6 pl-8">
                                <div className="1 flex justify-center lg:justify-end items-center flex-wrap">
                                    {allSocialData &&
                                        allSocialData.map((val, i) => {
                                            if (val.name !== 'Tel' && val.name !== 'Email') {
                                                return (
                                                    <div className="flex flex-col items-center ml-6 mb-2">
                                                        <div className="relative">
                                                            <img
                                                                src={this.callImageSocial(val.id)}
                                                                onClick={() => this.redirectSocial(val.id, userInfoData.socials)}
                                                                className={`${this.filterSocial(
                                                                    val.id,
                                                                    userInfoData.socials
                                                                )} w-14 h-14 rounded-xl bg-cover `}
                                                            />
                                                            <div
                                                                onClick={() => this.openModalSocialUpdate(val, userInfoData.socials)}
                                                                className="flex justify-center items-center cursor-pointer  !w-15 !h-15 absolute -right-4 -top-4 w-10 h-10 rounded-full bg-gray-200 border border-white"
                                                            >
                                                                <Icon color="grey" path={mdiSquareEditOutline} size={1.2} />
                                                            </div>
                                                        </div>
                                                        {/* <label>{val.name}</label> */}
                                                    </div>
                                                )
                                            }
                                        })}
                                </div>
                                <div className="flex items-center justify-end  mt-8 flex-col-reverse lg:flex-row">
                                    <div className="mb-6 lg:mb-0 flex justify-center lg:w-[20%] lg:justify-end">
                                        <Popup
                                            trigger={
                                                <div className="pl-4">
                                                    <div className="w-16 cursor-pointer bounceAnim drop-shadow-md">
                                                        <img
                                                            src="/assets/images/icon/updateUserInfo.png"
                                                            alt="updateUserInfo_button"
                                                            onClick={this.openModalUpdateUser}
                                                        />
                                                    </div>
                                                </div>
                                            }
                                            content={`${t('user.updateInfo')}`}
                                            basic
                                        />
                                        <Popup
                                            trigger={
                                                <div className="pl-4">
                                                    <div className="w-16 cursor-pointer bounceAnim drop-shadow-md">
                                                        <img
                                                            src="/assets/images/icon/delegate.png"
                                                            alt="delegate_button"
                                                            onClick={this.openModalDelegate}
                                                        />
                                                    </div>
                                                </div>
                                            }
                                            content={`${t('user.delegate')}`}
                                            basic
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            {/* <hr className="my-6 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " /> */}
                            <div className="flex items-center mb-4">
                                <Icon color="grey" path={mdiPhoneClassic} size={1.3} />
                                <p className="text-xl font-normal text-navy-700 truncate pl-3 ">
                                    {userInfoData.tel} {userInfoData.ext ? `- ${userInfoData.ext}` : ''}
                                </p>
                            </div>
                            {userInfoData && userInfoData.isShowMobile && (
                                <div className="flex items-center mb-4">
                                    <Icon color="grey" path={mdiPhone} size={1.3} />
                                    <p className="text-xl font-normal text-navy-700 truncate pl-3 ">{userInfoData.mobile}</p>
                                </div>
                            )}
                            <p className="!text-base font-normal text-navy-700 truncate ">
                                {t('userProfile.updateProfileDate')} {dayjs(userInfoData.updateDateTime).format('DD/MM/YYYY')}
                            </p>
                        </div>

                        <Transition.Group animation={'fade down'} duration={500}>
                            <Modal onClose={this.closeModalUpdateUser} open={modalUpdateUser} closeOnDimmerClick={false} closeIcon>
                                <div className="w-full p-6 py-8">
                                    <p className="text-center pb-4 font-semibold">{t('common.update')}</p>
                                    <div className="relative mb-4 flex justify-between flex-col lg:flex-row">
                                        <div className="w-full lg:w-[50%] lg:pr-2">
                                            <p className="text-xl ">
                                                {t('userProfile.firstNameEn')} <span className="text-red-500">*</span>
                                            </p>
                                            <input
                                                onChange={this.onChange}
                                                name={'firstNameEN'}
                                                value={firstNameEN}
                                                className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                            />
                                        </div>
                                        <div className="w-full lg:w-[50%] lg:pl-2 ">
                                            <p className="text-xl ">
                                                {t('userProfile.lastNameEn')} <span className="text-red-500">*</span>
                                            </p>
                                            <input
                                                onChange={this.onChange}
                                                name={'lastNameEN'}
                                                value={lastNameEN}
                                                className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                            />
                                        </div>
                                    </div>
                                    <div className="relative mb-4 flex justify-between flex-col lg:flex-row">
                                        <div className="w-full lg:w-[50%] lg:pr-2">
                                            <p className="text-xl ">
                                                {t('userProfile.firstNameTh')} <span className="text-red-500">*</span>
                                            </p>
                                            <input
                                                onChange={this.onChange}
                                                name={'firstNameTH'}
                                                value={firstNameTH}
                                                className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                            />
                                        </div>
                                        <div className="w-full lg:w-[50%] lg:pl-2">
                                            <p className="text-xl ">
                                                {t('userProfile.lastNameTh')} <span className="text-red-500">*</span>
                                            </p>
                                            <input
                                                onChange={this.onChange}
                                                name={'lastNameTH'}
                                                value={lastNameTH}
                                                className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                            />
                                        </div>
                                    </div>
                                    <div className="relative mb-4 flex justify-between flex-col lg:flex-row">
                                        <div className="w-full lg:w-[50%] lg:pr-2">
                                            <p className="text-xl ">{t('userProfile.nickname')} </p>
                                            <input
                                                onChange={this.onChange}
                                                name={'nickname'}
                                                value={nickname}
                                                className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                            />
                                        </div>
                                        <div className="w-full lg:w-[50%] lg:pl-2">
                                            <p className="text-xl ">{t('userProfile.gender')}</p>
                                            <div className="flex items-center">
                                                {genderList.length > 0 &&
                                                    genderList.map((val, i) => {
                                                        return (
                                                            <div className="pr-3">
                                                                <Radio
                                                                    label={isEngLish ? val.nameEn : val.nameTh}
                                                                    value={val.code}
                                                                    checked={gender === val.code}
                                                                    name="gender"
                                                                    onChange={() => this.onChangeGender(val.code)}
                                                                />
                                                            </div>
                                                        )
                                                    })}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative mb-4 flex justify-between flex-col lg:flex-row">
                                        <div className="relative mb-4 lg:pr-2 w-full lg:w-[50%] flex ">
                                            <div className="w-[70%] mr-4">
                                                <p className="text-xl ">{t('userProfile.teltphone')}</p>
                                                <input
                                                    onChange={this.onChange}
                                                    name={'tel'}
                                                    value={tel}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xl ">{t('userProfile.ext')}</p>
                                                <input
                                                    onChange={this.onChange}
                                                    name={'ext'}
                                                    value={ext}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                            </div>
                                        </div>
                                        <div className="relative mb-4 lg:pl-2 w-full lg:w-[50%] flex">
                                            <div className="relative mb-4 lg:pl-2 w-full lg:w-[60%]">
                                                <p className="text-xl ">{t('userProfile.mobile')}</p>
                                                <input
                                                    onChange={this.onChange}
                                                    name={'mobile'}
                                                    value={mobile}
                                                    className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                                />
                                            </div>
                                            <div className="relative mb-4 lg:pl-2 w-full lg:flex-1 flex justify-end items-end">
                                                <Checkbox
                                                    name={'isShowMobile'}
                                                    value={isShowMobile}
                                                    checked={isShowMobile}
                                                    onChange={this.onChange}
                                                    onClick={this.handleClickIsMobile}
                                                    className="!text-xl"
                                                    label={t('userProfile.showMobile')}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative mb-4 ">
                                        <p className="text-xl ">{t('userProfile.profileTitle')}</p>
                                        <input
                                            onChange={this.onChange}
                                            name={'profileTitle'}
                                            value={profileTitle}
                                            className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                        />
                                    </div>
                                    <div className="flex justify-center">
                                        <Button className="btnBlue baseBtn" onClick={() => this.submitUpdate('info')}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiCheck} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">Submit</div>
                                        </Button>
                                        <Button className="btnRed baseBtn" onClick={this.closeModalUpdateUser}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiClose} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">Cancel</div>
                                        </Button>
                                    </div>
                                </div>
                            </Modal>
                        </Transition.Group>
                        {isOpenModalUpload && (
                            <UploadFileModal
                                open={isOpenModalUpload}
                                headerText="Upload File"
                                onSetFile={this.onSetFile}
                                actions={
                                    <Grid>
                                        <Grid.Row>
                                            <Grid.Column>
                                                <div className="flex justify-center">
                                                    <Button className="btnRed baseBtn" onClick={() => this.setState({ isOpenModalUpload: false })}>
                                                        <div className="wrapperIconBtn">
                                                            <Icon path={mdiClose} size={1.2} />
                                                        </div>
                                                        <div className="wrapperContentBtn textBtn"> {t('common.close')}</div>
                                                    </Button>
                                                </div>
                                            </Grid.Column>
                                        </Grid.Row>
                                    </Grid>
                                }
                            />
                        )}
                        <Transition visible={modalUpdateSocial} animation="scale" duration={500}>
                            <Modal onClose={this.closeModalUpdateSocial} open={modalUpdateSocial} closeOnDimmerClick={false} closeIcon>
                                <div className="w-full p-6">
                                    <h1 className="text-center">Update {socialName}</h1>
                                    <div className="relative mb-4">
                                        <p className="text-xl ">
                                            {socialName} ID / {socialName} Username
                                        </p>
                                        <input
                                            onChange={this.onChange}
                                            name={'socialTextId'}
                                            value={socialTextId}
                                            className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                        />
                                    </div>
                                    <div className="relative mb-4">
                                        <p className="text-xl ">{socialName} Title</p>
                                        <input
                                            onChange={this.onChange}
                                            name={'socialTitle'}
                                            value={socialTitle}
                                            className="p-4 placeholder-transparent h-16 w-full border  text-gray-900 focus:outline-none "
                                        />
                                    </div>
                                    <div className="flex justify-center">
                                        <Button className="btnBlue baseBtn" onClick={this.submitUpdateSocial}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiCheck} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">Submit</div>
                                        </Button>
                                        <Button className="btnRed baseBtn" onClick={this.closeModalUpdateSocial}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiClose} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">Cancel</div>
                                        </Button>
                                    </div>
                                </div>
                            </Modal>
                        </Transition>
                        <Transition visible={modalDelegate} animation="scale" duration={500}>
                            <Modal onClose={this.closeModalDelegate} open={modalDelegate} closeOnDimmerClick={false} closeIcon>
                                <div className="w-full p-6">
                                    <h1 className="text-center">{t('user.delegate')}</h1>
                                    <div className="relative mb-4">
                                        <p className="text-2xl mb-1 ">{t('user.delegate')}</p>
                                        <Dropdown
                                            onChange={this.onChangeDropdown}
                                            placeholder={t('user.delegate')}
                                            fluid
                                            selection
                                            options={allUser}
                                            search
                                            name="delegatePerson"
                                            value={delegatePerson}
                                        />
                                    </div>
                                    <div className="relative mb-4 w-full">
                                        <p className="text-2xl mb-1 ">{t('settings.expires_on')}</p>
                                        <Input
                                            placeholder="expire date"
                                            name="expireDateDelegate"
                                            value={expireDateDelegate}
                                            onChange={this.onChange}
                                            type="date"
                                            className="!w-1/4"
                                        />
                                    </div>
                                    <div className="flex justify-center">
                                        <Button
                                            className="btnBlue baseBtn "
                                            onClick={() => this.submitUpdate('delegate')}
                                            disabled={!delegatePerson || !expireDateDelegate}
                                        >
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiCheck} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">Submit</div>
                                        </Button>
                                        <Button className="btnRed baseBtn" onClick={this.closeModalDelegate}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiClose} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">Cancel</div>
                                        </Button>
                                    </div>
                                </div>
                            </Modal>
                        </Transition>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

ProfileUser.default = {}
export default ProfileUser
