import React from 'react'
import { translate } from 'react-switch-lang'
import { Checkbox, Form, Input, Select } from 'semantic-ui-react'
import ButtonFooter from '../../component/buttonFooter'
import TextEditor from '../../../share/components/textEditor'
import '../../../../scss/job/viewFormJob.scss'

class ViewFormJob extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

            jobDescriptionEn: '',
            jobDescriptionTh: '', 
            teamAdminCanApproveAnnouncement: false,
            approveAnnouncementUserId: false,
            ...this.props.data
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        if (name === 'isActive') {
            newValue = checked
        } else if (name === 'isPermanent') {
            newValue = checked
        }
        this.setState({ [name]: newValue })
    }
    onChangeEditorTh = (value) => {
        this.setState({ jobDescriptionTh: value });
    }
    onChangeEditorEn = (value) => {
        this.setState({ jobDescriptionEn: value });
    }

    submitData = () => {
        const {
            nameEn,
            nameTh,
            descriptionEn,
            descriptionTh,
            costCenterId,
            location,
            email,
            teamLimit,
            teamAdmins,
            teamAdminCanApproveAnnouncement,
            approveAnnouncementUserId,
            jobDescriptionEn,
            jobDescriptionTh
        } = this.state

        let body = {
            nameEn: nameEn ? nameEn : '',
            nameTh: nameTh ? nameTh : '',
            descriptionEn: descriptionEn ? descriptionEn : '',
            descriptionTh: descriptionTh ? descriptionTh : '',
            costCenterId: costCenterId ? costCenterId : '',
            location: location ? location : '',
            email: email ? email : '',
            teamLimit: teamLimit ? teamLimit : [],
            teamAdmins: teamAdmins ? teamAdmins : [],
            teamAdminCanApproveAnnouncement: teamAdminCanApproveAnnouncement,
            approveAnnouncementUserId: approveAnnouncementUserId,
            jobDescriptionEn: jobDescriptionEn ? jobDescriptionEn : '',
            jobDescriptionTh: jobDescriptionTh ? jobDescriptionTh : ''
        }
        this.props.submitData(body)
        console.log('555555555',body)
    }

    render() {
        const { t, isView, title, backFn, userOptions} = this.props
        const {
            nameEn,
            nameTh,
            descriptionEn,
            descriptionTh,
            costCenterId,
            location,
            email,
            teamAdminCanApproveAnnouncement,
            approveAnnouncementUserId,
            jobDescriptionEn,
            jobDescriptionTh
        } = this.state

        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-4xl text-black">{title}</div>
                        <hr className="my-4" />
                        {/* <br></br> */}
                        <Form>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="nameEn"
                                        onChange={this.onChange}
                                        value={nameEn}
                                        placeholder={t('settings.nameEn')}
                                        label={t('settings.nameEn')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="nameTh"
                                        onChange={this.onChange}
                                        value={nameTh}
                                        placeholder={t('settings.nameTh')}
                                        label={t('settings.nameTh')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        control={Input}
                                        name="descriptionEn"
                                        onChange={this.onChange}
                                        
                                        value={descriptionEn}
                                        placeholder={t('settings.descriptionEn')}
                                        label={t('settings.descriptionEn')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        control={Input}
                                        name="descriptionTh"
                                        onChange={this.onChange}
                                        value={descriptionTh}
                                        placeholder={t('settings.descriptionTh')}
                                        label={t('settings.descriptionTh')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="costCenterId"
                                        onChange={this.onChange}
                                        value={costCenterId}
                                        placeholder={t('settings.costCenterId')}
                                        label={t('settings.costCenterId')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="location"
                                        onChange={this.onChange}
                                        value={location}
                                        placeholder={t('settings.location')}
                                        label={t('settings.location')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="email"
                                        onChange={this.onChange}
                                        value={email}
                                        placeholder={t('settings.email')}
                                        label={t('settings.email')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>

                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        control={Checkbox}
                                        name="teamAdminCanApproveAnnouncement"
                                        onChange={this.onChange}
                                        checked={teamAdminCanApproveAnnouncement}
                                        placeholder={t('settings.teamAdminCanApproveAnnouncement')}
                                        label={t('settings.teamAdminCanApproveAnnouncement')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        control={Select}
                                        options={userOptions}
                                        name="approveAnnouncementUserId"
                                        onChange={this.onChange}
                                        value={approveAnnouncementUserId}
                                        placeholder={t('settings.approveAnnouncementUserId')}
                                        label={t('settings.approveAnnouncementUserId')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <br></br>
                        </Form>

                        <Form.Group grouped>
                            <div className="head-job w-[49.5%]">
                                <label>Job DescriptionTh</label>
                            <TextEditor name="jobDescriptionTh" value={jobDescriptionTh} onChangeEditor={this.onChangeEditorTh} disabled={isView} />
                        <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            </div>
                       
                            <div className="head-job w-[49.5%]">
                                <label>Job jobDescriptionEn</label>
                            <TextEditor name="jobDescriptionEn" value={jobDescriptionEn} onChangeEditor={this.onChangeEditorEn} disabled={isView} />
                        <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            </div>
                        </Form.Group>

                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={
                                !nameTh ||
                                !(nameTh.trim() !== '') ||
                                !nameEn ||
                                !(nameEn.trim() !== '') ||
                                !costCenterId ||
                                !(costCenterId.trim() !== '') ||
                                !email ||
                                !(email.trim() !== '') ||
                                !jobDescriptionTh ||
                                !(jobDescriptionTh.trim() !== '') ||
                                !jobDescriptionEn ||
                                !(jobDescriptionEn.trim() !== '')
                            }
                            backFn={backFn}
                        />
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

ViewFormJob.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormJob)
