import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { Form, Select, Input } from 'semantic-ui-react'
import { setDefaultUserDropdown, checkArrayAlready } from '../../../../constant'
import { getAllCookies, getDelegateToMe } from '../../../../../lib'
class UserDropdownOptions extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            reqUserId: '',
            agencyCode: '',
            agency: '',
            isDefault: true,
            userOptions: [],
            canEdit: true
        }
    }
    setDafaultData = () => {
        const { allUser, isCreate, documentByID, setDetail } = this.props
        const { user_id } = getAllCookies()
        const delegateIds = JSON.parse(getDelegateToMe())
        let userId = !isCreate && documentByID && documentByID.document.reqUserId ? documentByID.document.reqUserId : user_id
        let userOptionSelect = [user_id, ...delegateIds, userId]
        userOptionSelect = [...new Set(userOptionSelect)]
        const newOptionsUser = allUser.filter((val) => userOptionSelect.includes(val.id))
        const userOptions = setDefaultUserDropdown(newOptionsUser)
        if (checkArrayAlready(userOptions)) {
            const userTeam = userOptions.filter((val) => val.id === userId)
            let obj = userTeam[0]
            this.setState({
                userOptions: userOptions,
                agencyCode: obj.team ? obj.team.costCenterId : '',
                agency: obj.team ? obj.team.nameTh : '',
                reqUserId: userId
            })
            if (setDetail)
                this.props.setUserDetail({ costCenterId: obj.team ? obj.team.id : '', agency: obj.team ? obj.team.nameTh : '', reqUserId: userId })
        } else {
            this.setState({ agencyCode: '', agency: '', userOptions: [], reqUserId: '' })
        }
        this.setState({ isDefault: false, canEdit: !isCreate ? documentByID.canEdit : true })
        this.props.onChangeReqUser(this.state.reqUserId ? this.state.reqUserId : user_id, true)
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
        if (checkArrayAlready(this.state.userOptions)) {
            const userTeam = this.state.userOptions.filter((val) => val.id === value)
            let obj = userTeam[0]
            this.setState({ agencyCode: obj.team.costCenterId, agency: obj.team.nameTh, reqUserId: value })
            if (this.props.setDetail) this.props.setUserDetail({ costCenterId: obj.team.id, agency: obj.team.nameTh, reqUserId: value })
        } else {
            this.setState({ agencyCode: '', agency: '', userOptions: [], reqUserId: '' })
        }
        this.props.onChangeReqUser(value, false)
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id || !this.props.isCreate
                ? this.state.canEdit !== prevProps.documentByID.canEdit
                : false
        ) {
            this.setDafaultData()
        }
    }
    render() {
        const { isDefault, userOptions, agencyCode, agency, reqUserId, canEdit } = this.state
        const { t, canEditDocument, isCreate } = this.props
        isDefault && this.setDafaultData()
        return (
            <Fragment>
                <div className="flex justify-center w-full flex-col items-center">
                    <div className="mainForm w-full">
                        <div className="flex flex-wrap secondForm select-user-components !mb-0">
                            <div className="w-full lg:w-[40%] ">
                                <Form.Field
                                    control={Select}
                                    label={t('generalAdmin.requesterCode')}
                                    name="reqUserId"
                                    options={userOptions}
                                    placeholder="รหัสผู้ขอ"
                                    value={reqUserId}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </div>
                            <div className="flex-1 lg:mx-6">
                                <Form.Field
                                    control={Input}
                                    label="รหัสหน่วยงานต้นสังกัด"
                                    name="agencyCode"
                                    placeholder="รหัสหน่วยงานต้นสังกัด"
                                    value={agencyCode}
                                    disabled
                                />
                            </div>
                            <div className="flex-1">
                                <Form.Field
                                    control={Input}
                                    label="หน่วยงานต้นสังกัด"
                                    name="agency"
                                    placeholder="หน่วยงานต้นสังกัด"
                                    value={agency}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(UserDropdownOptions)
