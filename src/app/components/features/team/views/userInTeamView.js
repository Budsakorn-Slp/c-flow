/* eslint-disable jsx-a11y/alt-text */
import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import UserCard from '../../share/components/userCard'
import { getLanguage } from 'react-switch-lang'
class TeamView extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false
        }
    }
    getBannerTeam = () => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/team/banner/${this.props.teamID}`
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg'
    }
    getImageTeam = () => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/team/logo/${this.props.teamID}`
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg'
    }
    onClickBack = () => {
        this.props.onClickBack()
    }
    render() {
        const { t, dataMembers, socials } = this.props
        let memberList = dataMembers ? dataMembers.members : []
        console.log('memberList ::', memberList)
        let isEnglish = getLanguage() === 'en'
        return (
            <Fragment>
                <div className="w-full ">
                    <div className="relative mb-6">
                        <div className="w-full relative h-60 ">
                            <img className=" w-full h-60 rounded-md object-cover" src={this.getBannerTeam()} />
                            <div className="h-28 w-full  absolute top-1/2 transform  -translate-y-1/2  px-4 ">
                                <div className="flex justify-between w-full items-center flex-col lg:flex-row">
                                    <div className="flex items-center">
                                        <img className="h-28 w-28 object-contain rounded-md" src={this.getImageTeam()} />
                                        <div>
                                            <h1 className="text-start text-white font-semibold ml-4 truncate outline-1 drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                                                {isEnglish ? dataMembers.nameEn : dataMembers.nameTh}
                                            </h1>
                                            <h3 className=" text-start text-white font-semibold ml-4 truncate outline-1 drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                                                {isEnglish
                                                    ? dataMembers.companyBranch
                                                        ? dataMembers.companyBranch.nameEn
                                                        : ''
                                                    : dataMembers.companyBranch
                                                    ? dataMembers.companyBranch.nameTh
                                                    : ''}
                                            </h3>
                                            <h3 className=" text-start text-white font-semibold ml-4 truncate outline-1 drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                                                {isEnglish
                                                    ? dataMembers.location
                                                        ? dataMembers.location
                                                        : dataMembers.companyBranch
                                                        ? dataMembers.companyBranch.addressEn
                                                        : ''
                                                    : dataMembers.location
                                                    ? dataMembers.location
                                                    : dataMembers.companyBranch
                                                    ? dataMembers.companyBranch.addressTh
                                                    : ''}
                                            </h3>
                                        </div>
                                    </div>
                                    <h2 className="  text-2xl text-white outline-1 drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]">
                                        {memberList.length} {t('userList.total')}
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between  flex-col lg:flex-row">
                        <div className="w-full lg:w-[40%]  lg:h-[calc(100vh-290px)] overflow-auto  py-4  opacityGrayBg flex justify-center items-center rounded-md">
                            <h1 className="text-center text-gray-300">Announce is coming soon...</h1>
                        </div>
                        <div className="w-full lg:w-[60%] lg:h-[calc(100vh-290px)] overflow-auto lg:pl-4">
                            <UserCard users={memberList} socials={socials} isShowDepartment={false} />
                        </div>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(TeamView)
