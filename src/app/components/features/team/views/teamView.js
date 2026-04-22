import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { Label, Icon, Input, Form, Select } from 'semantic-ui-react'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { checkArrayAlready } from '../../../../constant'
class TeamView extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            defaultTeam: [],
            teamList: [],
            searchText: '',
            isSetDefault: true,
            arrayCompanyBranchs: []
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
        let image = CORE_API_ENDPOINT + '/image/team/logo/' + id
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
    onSearchTeamList = (e, { value, name }) => {
        this.setState({ [name]: value }, () => {
            const { defaultTeam, searchText, companyBranchId } = this.state
            let textValue = this.toLowerCaseText(searchText)
            let arrayTeam = []
            let filterTeam = defaultTeam.filter(
                (val) =>
                    this.toLowerCaseText(val.nameEn).includes(textValue) ||
                    this.toLowerCaseText(val.nameTh).includes(textValue) ||
                    this.toLowerCaseText(val.costCenterId).includes(textValue)
            )
            if (companyBranchId) {
                arrayTeam = filterTeam.filter((val) => val.companyBranchId && val.companyBranchId === companyBranchId)
            } else {
                arrayTeam = filterTeam
            }
            this.setState({ teamList: arrayTeam, [name]: value })
        })
    }
    setSetDefault = () => {
        const { allTeams, companyBranchs, isEnglish } = this.props
        let arrayCompanyBranchs =
            checkArrayAlready(companyBranchs) &&
            companyBranchs.map((val) => {
                val.value = val.id
                val.key = val.id
                val.text = isEnglish ? val.nameEn : val.nameTh
                return val
            })
        let emptySelect = {
            value: null,
            key: null,
            text: isEnglish ? 'All Team' : 'ทั้งหมด'
        }
        arrayCompanyBranchs.unshift(emptySelect)
        let teams = checkArrayAlready(allTeams) ? allTeams : []
        this.setState({
            isSetDefault: false,
            arrayCompanyBranchs: arrayCompanyBranchs,
            defaultTeam: teams,
            teamList: teams
        })
    }
    render() {
        const { t, isEnglish } = this.props
        const { teamList, searchText, companyBranchId, isSetDefault, arrayCompanyBranchs } = this.state
        // let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${userId}`;
        isSetDefault && this.setSetDefault()
        return (
            <Fragment>
                <div className="w-full ">
                    <h1 className="text-center font-semibold  mb-6">{`${t('menu.teams')}`}</h1>
                    <div className="flex justify-end pr-4 pb-2">
                        <Form.Group widths="equal" className="mr-4">
                            <Form.Field
                                control={Select}
                                search
                                clearable
                                // label={t('core.project')}
                                placeholder={t('menu.companyBranch')}
                                name="companyBranchId"
                                value={companyBranchId}
                                options={arrayCompanyBranchs}
                                onChange={this.onSearchTeamList}
                            />
                        </Form.Group>
                        <Input
                            icon="search"
                            placeholder={`${t('common.search')}`}
                            onChange={this.onSearchTeamList}
                            name={'searchText'}
                            value={searchText}
                            autoComplete="off"
                        />
                    </div>
                    <div className="flex flex-wrap justify-start overflow-y-auto max-h-[calc(100vh-215px)]">
                        {checkArrayAlready(teamList) ? (
                            teamList.map((val, i) => {
                                return (
                                    <div className="w-1/2 lg:w-[20%]  p-4" key={i}>
                                        <div
                                            onClick={() => this.onClickSelectTeam(val.id)}
                                            className="bg-white border border-gray-200 rounded-lg shadow relative cursor-pointer transition-transform hover:scale-105 p-4"
                                        >
                                            <img className="h-[250px] max-h-[250px] object-contain mx-auto" src={this.getImageTeam(val.id)} alt="" />
                                            <div className="pt-2">
                                                <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 truncate">
                                                    {isEnglish ? val.nameEn : val.nameTh}
                                                </h3>
                                                <p className="mb-3 text-xl font-normal text-gray-700 truncate">
                                                    {isEnglish ? val.descriptionEn : val.descriptionTh}
                                                </p>
                                                <div className="truncate">{`${t('settings.location')} : ${
                                                    isEnglish
                                                        ? val.location
                                                            ? val.location
                                                            : val.companyBranch
                                                            ? val.companyBranch.addressEn
                                                            : ''
                                                        : val.location
                                                        ? val.location
                                                        : val.companyBranch
                                                        ? val.companyBranch.addressTh
                                                        : ''
                                                }`}</div>
                                            </div>
                                            <Label className=" !rounded-full !bg-white !p-2 !px-4 cursor-pointer absolute top-3 right-3 !flex !justify-center !items-center">
                                                <Icon className="!flex !justify-center !m-0 text-black " name="users" size="large" />
                                                <span className="text-xl ml-2"> {val.members.length}</span>
                                            </Label>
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

export default translate(TeamView)
