import React from 'react'
import { Form, Select } from 'semantic-ui-react'
import { t, translate } from 'react-switch-lang'
import moment from 'moment'
import { dateTimeFormat } from '../../../../../constant'
import ButtonFooter from '../../component/buttonFooter'

class UserForm extends React.Component {
    constructor(props) {
        super(props)
        const { data } = this.props
        console.log('data', data)
        this.state = {
            ...data,
            directReportUserId: data && data.directReportUserId && data.directReportUserId.id ? data.directReportUserId.id : "",
            teamId: data && data.teamId ? data.teamId : "",
            jobId: data && data.jobId ? data.jobId : "",
            startWorkingDate: data && data.startWorkingDate ? moment(data.startWorkingDate).format(dateTimeFormat.dateApi) : "",
            endWorkingDate: data && data.endWorkingDate ? moment(data.endWorkingDate).format(dateTimeFormat.dateApi) : "",
            dateOfBirth: data && data.dateOfBirth ? moment(data.dateOfBirth).format(dateTimeFormat.dateApi) : ""
            // firstNameEN: data ? data.firstNameEN : '',
            // lastNameEN: data ? data.lastNameEN : '',
            // firstNameTH: data ? data.firstNameTH : '',
            // lastNameTH: data ? data.lastNameTH : '',
            // dateOfBirth: data ? data.dateOfBirth : '',
            // gender: data ? data.gender : '',
            // email: data ? data.email : '',
            // recoveryEmail: data ? data.recoveryEmail : '',
            // tel: data ? data.tel : '',
            // ext: data ? data.ext : '',
            // mobile: data ? data.mobile : '',
            // empId: data ? data.empId : '',
            // level: data ? data.level : 1,
            // teamId: data ? data.teamId : '',
            // directReportUserId: data ? data.directReportUserId  : '',
            // startWorkingDate: data ? data.startWorkingDate : '',
            // endWorkingDate: data ? data.endWorkingDate : '',
            // isPermanent: data ? data.isPermanent : false,
            // jobId: data ? data.jobId : '',
            // defaultValue: true,
            // teamOptions: [],
            // jobOptions: [],
            // userOptions: [],
            // directReportUserId:
        }
    }
    onChange = (e, { name, value, checked }) => {
        if (name !== 'isPermanent') {
            this.setState({ [name]: value })
        } else {
            this.setState({ [name]: checked })
        }
    }
    submitData = () => {
        const {
            firstNameTH, lastNameTH, firstNameEN, lastNameEN, dateOfBirth, gender,
            empId, email, mobile, tel, ext, startWorkingDate, endWorkingDate,
            isPermanent, level, teamId, directReportUserId, jobId, rfid
        } = this.state
        let body = {
            firstNameEN: firstNameEN ? firstNameEN : "",
            lastNameEN: lastNameEN ? lastNameEN : "",
            firstNameTH: firstNameTH ? firstNameTH : "",
            lastNameTH: lastNameTH ? lastNameTH : "",
            dateOfBirth: dateOfBirth ? dateOfBirth : "",
            gender: gender ? gender : "",
            email: email ? email : "",
            tel: tel ? tel : "",
            ext: ext ? ext : "",
            mobile: mobile ? mobile : "",
            empId: empId ? empId : "",
            level: level ? level : "",
            teamId: teamId ? teamId : "",
            directReportUserId: directReportUserId ? directReportUserId : "",
            startWorkingDate: startWorkingDate ? startWorkingDate : "",
            endWorkingDate: endWorkingDate ? endWorkingDate : "",
            isPermanent: isPermanent ? isPermanent : "",
            jobId: jobId ? jobId : "",
            rfid: rfid ? rfid : ""
        }
        console.log('body', body)
        this.props.onSubmitUser(body, this.props.title)
    }

    onClickBack = () => {
        this.props.backToPageUser()
    }
    setDropdownData = (array) => {
        // eslint-disable-next-line array-callback-return
        array.map((value) => {
            value.key = value.id
            value.value = value.id
            value.text = value.fullNameTH ? value.fullNameTH : value.nameTh
        })
        return array
    }
    // setDefaultValue = () => {
    //     const { allTeams, jobsList, userList } = this.props
    //     let teams = this.setDropdownData(allTeams)
    //     let jobs = this.setDropdownData(jobsList)
    //     let users = this.setDropdownData(userList)
    //     this.setState({ defaultValue: false, teamOptions: teams, jobOptions: jobs, userOptions: users })
    // }

    onCheckButton = () => {
        const { isEndWorking } = this.props
        const { firstNameTH, lastNameTH, firstNameEN, lastNameEN, dateOfBirth, gender,
            empId, email, startWorkingDate, endWorkingDate, level, teamId, directReportUserId, jobId
        } = this.state
        if (isEndWorking) {
            return !endWorkingDate
        } else {
            return !firstNameTH || !lastNameTH || !firstNameEN || !lastNameEN ||
                !dateOfBirth || !gender || !empId || !email || !startWorkingDate ||
                !level || !teamId || !directReportUserId || !jobId
        }
    }

    render() {
        const {
            firstNameTH, lastNameTH, firstNameEN, lastNameEN, dateOfBirth, gender,
            empId, email, mobile, tel, ext, startWorkingDate,
            endWorkingDate, isPermanent, level, teamId, directReportUserId, jobId,
            rfid
        } = this.state

        const { title, genderOption, isView
            , userOptions, teamOptions, jobOptions, isUpdate, isEndWorking } = this.props
        // defaultValue && this.setDefaultValue()
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div>
                            <div className="text-black text-4xl">{title}</div>
                            <hr className="my-4" />
                            <br></br>
                            <Form>
                                {
                                    !isEndWorking &&
                                    <React.Fragment>
                                        <Form.Group>
                                            <Form.Input
                                                label={t('user.firstName') + '(' + (t('user.th') + ')')}
                                                placeholder={t('user.firstName') + '(' + (t('user.th') + ')')}
                                                name="firstNameTH"
                                                value={firstNameTH}
                                                width={8}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                            />
                                            <Form.Input
                                                label={t('user.lastName') + '(' + (t('user.th') + ')')}
                                                placeholder={t('user.firstName') + '(' + (t('user.th') + ')')}
                                                name="lastNameTH"
                                                value={lastNameTH}
                                                width={8}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                            />
                                        </Form.Group>
                                        <Form.Group>
                                            <Form.Input
                                                label={t('user.firstName') + '(' + (t('user.en') + ')')}
                                                placeholder={t('user.firstName') + '(' + (t('user.en') + ')')}
                                                name="firstNameEN"
                                                value={firstNameEN}
                                                width={8}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                            />
                                            <Form.Input
                                                label={t('user.lastName') + '(' + (t('user.en') + ')')}
                                                placeholder={t('user.lastName') + '(' + (t('user.en') + ')')}
                                                name="lastNameEN"
                                                value={lastNameEN}
                                                width={8}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                            />
                                        </Form.Group>
                                        <Form.Group widths={'equal'}>
                                            <Form.Input
                                                control={Select}
                                                label={t('user.gender')}
                                                placeholder={t('user.gender')}
                                                name="gender"
                                                value={gender}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                                options={genderOption}
                                            />
                                            <Form.Input
                                                label={t('user.dateOfBirth')}
                                                type="date"
                                                name="dateOfBirth"
                                                value={dateOfBirth}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                                max={moment().format(dateTimeFormat.dateApi)}
                                            />
                                            <Form.Input
                                                label={t('user.empId')}
                                                placeholder={t('user.empId')}
                                                name="empId"
                                                value={empId}
                                                onChange={this.onChange}
                                                disabled={isView || isUpdate}
                                                required
                                            />
                                        </Form.Group>

                                        <Form.Group widths={'equal'}>
                                            <Form.Input
                                                label={t('user.rfid')}
                                                placeholder={t('user.rfid')}
                                                name="rfid"
                                                value={rfid}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                            />
                                            <Form.Input
                                                label={t('user.email')}
                                                placeholder={t('user.email')}
                                                name="email"
                                                value={email}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                required
                                            />

                                        </Form.Group>
                                        <Form.Group widths={'equal'}>
                                            <Form.Input
                                                label={t('user.mobile')}
                                                placeholder={t('user.mobile')}
                                                name="mobile"
                                                value={mobile}
                                                onChange={this.onChange}
                                                disabled={isView}
                                            />
                                            <Form.Input
                                                label={t('user.tel')}
                                                placeholder={t('user.tel')}
                                                name="tel"
                                                value={tel}
                                                onChange={this.onChange}
                                                disabled={isView}
                                            />
                                            <Form.Input
                                                label={t('user.ext')}
                                                placeholder={t('user.ext')}
                                                name="ext"
                                                value={ext}
                                                onChange={this.onChange}
                                                disabled={isView}
                                            />
                                        </Form.Group>

                                        <Form.Group widths={'equal'}>
                                            <Form.Input
                                                control={Select}
                                                label={t('user.teamId')}
                                                placeholder={t('user.teamId')}
                                                name="teamId"
                                                value={teamId}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                options={teamOptions}
                                                required
                                            />
                                            <Form.Input
                                                control={Select}
                                                label={t('user.directReportUserId')}
                                                placeholder={t('user.directReportUserId')}
                                                name="directReportUserId"
                                                value={directReportUserId}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                options={userOptions}
                                                required
                                            />
                                            <Form.Input
                                                control={Select}
                                                label={t('user.jobId')}
                                                placeholder={t('user.jobId')}
                                                name="jobId"
                                                value={jobId}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                options={jobOptions}
                                                required
                                            />
                                        </Form.Group>
                                    </React.Fragment>
                                }
                                <Form.Group widths={'equal'}>
                                    <Form.Input
                                        label={t('user.startWorkingDate')}
                                        type="date"
                                        name="startWorkingDate"
                                        value={startWorkingDate}
                                        onChange={this.onChange}
                                        disabled={isView || isEndWorking}
                                        required={!isEndWorking || !isView}
                                    />
                                    <Form.Input
                                        label={t('user.endWorkingDate')}
                                        type="date"
                                        name="endWorkingDate"
                                        value={endWorkingDate}
                                        onChange={this.onChange}
                                        disabled={isView}
                                        required={isEndWorking}
                                    />
                                    {
                                        !isEndWorking &&
                                        <React.Fragment>

                                            <Form.Input
                                                label={t('user.level')}
                                                type="number"
                                                name="level"
                                                value={level}
                                                onChange={this.onChange}
                                                disabled={isView}
                                                min={1}
                                                required
                                            />
                                        </React.Fragment>
                                    }
                                </Form.Group>
                                {
                                    !isEndWorking &&
                                    <div className="flex items-center">
                                        <Form.Checkbox label="Permanent" disabled={title === 'View'} name="isPermanent" value={isPermanent} />
                                    </div>
                                }

                            </Form>

                            <ButtonFooter
                                isView={isView}
                                submitData={this.submitData}
                                conditionCheck={this.onCheckButton()}
                                backFn={this.onClickBack}
                            />


                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

UserForm.defaultProps = {
    isView: false,
    isCreate: false,
    isUpdate: false,
    isEndWorking: false
}

export default translate(UserForm)
