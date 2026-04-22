import React from "react";
import { translate } from "react-switch-lang";
import { Form, Image, Input, Select } from "semantic-ui-react";
import Button from '@material-ui/core/Button';
import Icon from '@mdi/react';
import { mdiCheck, mdiDeleteCircle } from '@mdi/js';
import UploadSingleFile from "../../../share/uploadSingleFile";
import { CORE_API_ENDPOINT } from "../../../../../../lib";
import ButtonFooter from "../../component/buttonFooter";


class ViewFormTeam extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            fileBaseLogo64: "",
            fileBaseBanner64: "",
            ...this.props.data
        }
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
    }

    submitData = () => {
        const { nameEn, nameTh, descriptionEn, descriptionTh
            , costCenterId, location, email
            , teamAdminCanApproveAnnouncement, approveAnnouncementUserId } = this.state
        let body = {
            nameEn: nameEn ? nameEn : "",
            nameTh: nameTh ? nameTh : "",
            descriptionEn: descriptionEn ? descriptionEn : "",
            descriptionTh: descriptionTh ? descriptionTh : "",
            costCenterId: costCenterId ? costCenterId : "",
            location: location ? location : "",
            email: email ? email : "",
            teamAdminCanApproveAnnouncement: teamAdminCanApproveAnnouncement ? teamAdminCanApproveAnnouncement : false,
            approveAnnouncementUserId: approveAnnouncementUserId ? approveAnnouncementUserId : null,
        }
        this.props.submitData(body)
    }

    onUploadFileLogo = (file) => {
        console.log("onUploadFile", file)
        if (file && file.base64) {
            this.setState({ fileBaseLogo64: file.base64, })
        }
    }

    clearUploadFileLogo = () => {
        this.setState({ fileBaseLogo64: "" })
    }

    uploadLogo = () => {
        const { updateLogo } = this.props
        const { fileBaseLogo64 } = this.state
        if (fileBaseLogo64) {
            updateLogo(this.returnBodyUpload(fileBaseLogo64))
        }
    }


    onUploadFileBanner = (file) => {
        console.log("onUploadFile", file)
        if (file && file.base64) {
            this.setState({ fileBaseBanner64: file.base64, })
        }
    }

    clearUploadFileBanner = () => {
        this.setState({ fileBaseBanner64: "" })
    }

    // uploadBanner = () => {
    //     const { updateLogo } = this.props
    //     const { fileBaseBanner64 } = this.state
    //     if (fileBaseBanner64) {
    //         console.log(this.returnBodyUpload(fileBaseBanner64))
    //         // updateLogo(this.returnBodyUpload(fileBaseBanner64))
    //     }
    // }

    returnBodyUpload = (file) => {
        // console.log("returnBodyUpload ", file)
        return ({
            base64: file
        })
    }

    submitDataFileLogo = () => {
        const { updateLogo } = this.props
        const { fileBaseLogo64 } = this.state
        if (fileBaseLogo64) {
            updateLogo(this.returnBodyUpload(fileBaseLogo64))
        }
    }

    submitDataFileBanner = () => {
        const { updateBanner } = this.props
        const { fileBaseBanner64 } = this.state
        if (fileBaseBanner64) {
            updateBanner(this.returnBodyUpload(fileBaseBanner64))
        }
    }

    render() {
        const { t, isView, title, backFn, userMasterOptions, isUpdateImage } = this.props
        const { id, nameEn, nameTh, descriptionEn, descriptionTh
            , costCenterId, location, email, approveAnnouncementUserId
            , fileBaseLogo64, fileBaseBanner64 } = this.state

        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-4xl text-black">{title}</div>
                        <hr className="my-4" />
                        {/* <br></br> */}
                        <div className="flex justify-between">
                            <div className="w-[50%]">
                                <Form>
                                    <div className="flex justify-between py-3">
                                        <div className="w-[98.5%]">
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
                                        <div className="w-[98.5%]">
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
                                        <div className="w-[98.5%]">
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
                                        <div className="w-[98.5%]">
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
                                        <div className="w-[98.5%]">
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
                                        <div className="w-[98.5%]">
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
                                        <div className="w-[98.5%]">
                                            <Form.Field
                                                // required={!isView}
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
                                    {/* <div className="flex justify-between py-3">
                                        <div className="w-[49.5%]">
                                            <Form.Field
                                                // required={!isView}
                                                control={Checkbox}
                                                name="teamAdminCanApproveAnnouncement"
                                                onChange={this.onChange}
                                                value={teamAdminCanApproveAnnouncement}
                                                placeholder={t('settings.teamAdminCanApproveAnnouncement')}
                                                label={t('settings.teamAdminCanApproveAnnouncement')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div> */}
                                    <div className="flex justify-between py-3">
                                        <div className="w-[98.5%]">
                                            <Form.Field
                                                search

                                                control={Select}
                                                options={userMasterOptions}
                                                name="approveAnnouncementUserId"
                                                onChange={this.onChange}
                                                value={approveAnnouncementUserId}
                                                placeholder={t('settings.approveAnnouncementUserId')}
                                                label={t('settings.approveAnnouncementUserId')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>

                                </Form>
                            </div>
                            <div className="w-[49.5%]">


                                <p className="titleField bold">{t('settings.logo')}</p>
                                {
                                    (isView) && !fileBaseLogo64 &&
                                    <Image Image src={`${CORE_API_ENDPOINT}/image/team/logo/${id ? id : ""}`} className='!max-w-[100px]' />
                                }
                                {
                                    fileBaseLogo64 &&
                                    <Image Image src={fileBaseLogo64} className='!max-w-[100px]' />

                                }
                                {
                                    isUpdateImage &&
                                    <UploadSingleFile
                                        setData={this.onUploadFileLogo}
                                        noShowButton={true}
                                    />
                                }
                                {
                                    (fileBaseLogo64 || fileBaseLogo64.trim() !== "") &&
                                    <div className="!flex items-center !mb-0 mt-4">
                                        <Button onClick={this.submitDataFileLogo} className="btnBlue baseBtn"
                                            disabled={!fileBaseLogo64}
                                        >
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiCheck} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">{t('common.uploadLogo')}</div>

                                        </Button>
                                        <Button className="add baseBtn !bg-red-600 !ml-0" onClick={this.clearUploadFileLogo}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiDeleteCircle} size={1.2} className="!text-slate-600" />
                                            </div>
                                            <div className="wrapperContentBtn textBtn"> {t('common.delete')}</div>
                                        </Button>
                                    </div>
                                }

                                {/* fileBaseBanner64 */}
                                <p className="titleField bold">{t('settings.banner')}</p>
                                {
                                    (isView) && !fileBaseBanner64 &&
                                    <Image Image src={`${CORE_API_ENDPOINT}/image/team/banner/${id ? id : ""}`} className='!max-w-[100px]' />
                                }
                                {
                                    fileBaseBanner64 &&
                                    <Image Image src={fileBaseBanner64} className='!max-w-[100px]' />

                                }
                                {
                                    isUpdateImage &&
                                    <UploadSingleFile
                                        setData={this.onUploadFileBanner}
                                        noShowButton={true}
                                    />
                                }
                                {
                                    (fileBaseBanner64 || fileBaseBanner64.trim() !== "") &&
                                    <div className="!flex items-center !mb-0 mt-4">
                                        <Button onClick={this.submitDataFileBanner} className="btnBlue baseBtn"
                                            disabled={!fileBaseBanner64}
                                        >
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiCheck} size={1.2} />
                                            </div>
                                            <div className="wrapperContentBtn textBtn">{t('common.uploadBanner')}</div>

                                        </Button>
                                        {/* <Button className="add baseBtn !bg-red-600 !ml-0" onClick={this.uploadBanner}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiDeleteCircle} size={1.2} className="!text-slate-600" />
                                            </div>
                                            <div className="wrapperContentBtn textBtn"> {t('common.upload')}</div>
                                        </Button> */}
                                        <Button className="btnBlue baseBtn !bg-red-600 !ml-0" onClick={this.clearUploadFileBanner}>
                                            <div className="wrapperIconBtn">
                                                <Icon path={mdiDeleteCircle} size={1.2} className="!text-slate-600" />
                                            </div>
                                            <div className="wrapperContentBtn textBtn"> {t('common.delete')}</div>
                                        </Button>
                                    </div>
                                }
                            </div>
                        </div>

                        <br></br>
                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={!nameTh || !(nameTh.trim() !== "") || !nameEn || !(nameEn.trim() !== "") ||
                                !costCenterId || !(costCenterId.trim() !== "") || !location || !(location.trim() !== "")}
                            backFn={backFn}
                        />

                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewFormTeam.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false,
    isUpdateImage: false
}
export default translate(ViewFormTeam)