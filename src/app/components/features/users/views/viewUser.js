import React from 'react'
import { translate } from 'react-switch-lang'
import { Input } from 'semantic-ui-react'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import UserCard from '../../share/components/userCard'

class ViewUser extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            datas: this.props.datas
        }
    }

    toLowerCaseText = (text) => {
        return text.toLowerCase()
    }

    onSearchTeamList = (event) => {
        const { value } = event.target
        const { datas } = this.props

        let textValue = this.toLowerCaseText(value)
        const filterTeam = datas.filter(
            (val) =>
                (val && val.fullNameEN && this.toLowerCaseText(val.fullNameEN).includes(textValue)) ||
                (val && val.fullNameTH && this.toLowerCaseText(val.fullNameTH).includes(textValue)) ||
                (val && val.mobile && this.toLowerCaseText(val.mobile).includes(textValue)) ||
                (val && val.username && this.toLowerCaseText(val.username).includes(textValue)) ||
                (val && val.empId && this.toLowerCaseText(val.empId).includes(textValue)) ||
                (val && val.email && this.toLowerCaseText(val.email).includes(textValue))
        )
        this.setState({ datas: filterTeam, searchText: value })
    }
    getImageTeam = (id) => {
        let image = CORE_API_ENDPOINT + '/image/myprofile/' + id
        return image
    }
    render() {
        const { t, socials } = this.props
        const { searchText, datas } = this.state
        // const langEn = getLanguage() === "en"
        return (
            <React.Fragment>
                <div className="w-full ">
                    <h1 className="text-center font-semibold  mb-6">{`${t('menu.users')}`}</h1>
                    <div className="flex justify-end pr-4">
                        <Input
                            icon="search"
                            placeholder={`${t('common.search')}`}
                            onChange={this.onSearchTeamList}
                            name={'searchText'}
                            value={searchText}
                            autoComplete="off"
                        />
                    </div>
                    <div className="flex flex-wrap justify-between mt-4 overflow-y-auto max-h-[calc(100vh-215px)]">
                        <UserCard users={datas} socials={socials} isShowDepartment={true}/>
                        {/* {Array.isArray(datas) && datas.length > 0 ? (
                            datas.map((val, i) => {
                                const length = val && Array.isArray(val.members) && val.members.length > 0 ? val.members.length : 0
                                return (
                                    <div className="w-1/2 lg:w-[20%]  p-4" key={i}>
                                        <div
                                            onClick={() => this.onClickSelectTeam(val.id)}
                                            className="bg-white border border-gray-200 rounded-lg shadow relative cursor-pointer transition-transform hover:scale-105"
                                        >
                                            <img className="h-[250px] max-h-[250px] object-contain mx-auto" src={this.getImageTeam(val.id)} alt="" />
                                            <div className="p-5">
                                                <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 truncate">{val && val.nameEn ? val.nameEn : ""}</h3>
                                                <p className="mb-3 text-xl font-normal text-gray-700 truncate">{val && val.descriptionEn ? val.descriptionEn : ""}</p>
                                                <div className="truncate">{`Location : ${val && val.location ? val.location : ""}`}</div>
                                            </div>
                                            <Label className=" !rounded-full !bg-white !p-2 !px-4 cursor-pointer absolute top-3 right-3 !flex !justify-center !items-center">
                                                <Icon className="!flex !justify-center !m-0 text-black " name="users" size="large" />
                                                <span className="text-xl ml-2"> {length}</span>
                                            </Label>
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p className="text-center text-gray-400 py-6 w-full">{t('share.noData')}</p>
                        )} */}
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

ViewUser.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewUser)
