/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { checkArrayAlready, checkEqualRequestState } from '../../../../constant'
import { mdiArrowLeft } from '@mdi/js'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
class TeamView extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            defaultTeam: !checkEqualRequestState(this.props.allTeams) && checkArrayAlready(this.props.allTeams) ? this.props.allTeams : [],
            teamList: !checkEqualRequestState(this.props.allTeams) && checkArrayAlready(this.props.allTeams) ? this.props.allTeams : [],
            searchText: ''
        }
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true })
    }
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false })
    }
    submitUpdate = (data) => {
        this.props.submitUpdate(data)
    }
    uploadProfile = (file) => {
        this.props.uploadProfile(file)
    }
    submitUpdateSocial = (body) => {
        this.props.submitUpdateSocial(body)
    }
    getImageTeam = (id) => {
        let image = CORE_API_ENDPOINT + '/image/teamAnnounceType/' + id
        return image
    }
    getImageTeamBanner = (id) => {
        let image = CORE_API_ENDPOINT + '/image/team/banner/' + id
        return image
    }
    onClickSelectTeam = (id) => {
        this.props.onClickSelectTeam(id)
    }
    toLowerCaseText = (text) => {
        return text.toLowerCase()
    }
    onClickBack = () => {
        this.props.onClickBack()
    }
    onSearchTeamList = (event) => {
        const { value } = event.target
        const { defaultTeam } = this.state
        let textValue = this.toLowerCaseText(value)
        const filterTeam = defaultTeam.filter(
            (val) =>
                this.toLowerCaseText(val.nameEn).includes(textValue) ||
                this.toLowerCaseText(val.nameTh).includes(textValue) ||
                this.toLowerCaseText(val.costCenterId).includes(textValue)
        )
        this.setState({ teamList: filterTeam, searchText: value })
    }
    callImage = (id) => {
        let image = CORE_API_ENDPOINT + '/image/teamAnnounceType/' + id
        return image
    }
    render() {
        const { t, isEnglish, teamAnnounce } = this.props
        console.log('teamAnnounce', teamAnnounce)
        return (
            <Fragment>
                <div className="lg:w-[80%] mx-auto bg-[#bababa29] rounded-md p-6 ">
                    {/* <h1 className="text-center font-semibold  mb-6">{`${t('master.announcements')}`}</h1> */}
                    <div className="flex justify-end mb-4">
                        <Button className="btnGray baseBtn" onClick={this.onClickBack}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiArrowLeft} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.back')}</div>
                        </Button>
                    </div>
                    <div className="lg:pt-20 overflow-y-auto max-h-[calc(100vh-210px)]">
                        <div className="flex justify-center flex-col items-center mb-10 ">
                            <img src={this.callImage(teamAnnounce.announceTypeId)} alt={`image-anounce`} />
                            <h1>{isEnglish ? teamAnnounce.titleEn : teamAnnounce.titleTh}</h1>
                        </div>
                        <div dangerouslySetInnerHTML={{ __html: isEnglish ? teamAnnounce.bodyEn : teamAnnounce.bodyTh }}></div>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(TeamView)
