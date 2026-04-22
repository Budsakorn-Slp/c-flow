import React from "react";
import { translate } from "react-switch-lang";
import { Checkbox, Form, Image, Input, Select } from "semantic-ui-react";

import UploadSingleFile from "../../../share/uploadSingleFile";
import { CORE_API_ENDPOINT } from "../../../../../../lib";
import Icon from '@mdi/react'
import { mdiDeleteCircle } from '@mdi/js'
import Button from '@material-ui/core/Button'
import ButtonFooter from "../../component/buttonFooter";

class ViewFormMenu extends React.Component {
    constructor(props) {
        super(props)
        const { data } = this.props
        this.state = {
            ...data,
            fileBase64: ""
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        if (name === "canFav") {
            newValue = checked
        }
        this.setState({ [name]: newValue })
    }

    submitData = () => {
        const { redirectUrl, menuTypeId, canFav, fileBase64, nameEn, nameTh } = this.state
        let body = {
            nameEn: nameEn,
            nameTh: nameTh,
            redirectUrl: redirectUrl,
            menuTypeId: menuTypeId ? menuTypeId : "",
            canFav: canFav ? canFav : false,
            base64: fileBase64 ? fileBase64 : ""
        }
        this.props.submitData(body)
    }

    onUploadFile = (file) => {
        console.log("onUploadFile", file)
        if (file && file.base64) {
            this.setState({ fileBase64: file.base64, })
        }
    }

    clearUploadFile = () => {

        this.setState({ fileBase64: "" })
    }

    render() {
        const { t, isView, isUpdate, title, backFn, menuTypeOptions } = this.props
        const { nameEn, nameTh, redirectUrl, menuTypeId, canFav, id, fileBase64 } = this.state
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-4xl text-black">{title}</div>
                        <hr className="my-4" />
                        {/* <br></br> */}
                        <Form>
                            <div className="flex justify-between">
                                <div className="w-[50%]">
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
                                                required={!isView}
                                                control={Input}
                                                name="redirectUrl"
                                                onChange={this.onChange}
                                                value={redirectUrl}
                                                placeholder={t('settings.redirectUrl')}
                                                label={t('settings.redirectUrl')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>
                                    <div className="flex justify-between py-3">
                                        <div className="w-[98.5%]">
                                            <Form.Field
                                                required={!isView}
                                                options={menuTypeOptions}
                                                control={Select}
                                                name="menuTypeId"
                                                onChange={this.onChange}
                                                value={menuTypeId}
                                                placeholder={t('settings.menuTypeId')}
                                                label={t('settings.menuTypeId')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>
                                    <div className="flex justify-between py-3">
                                        <div className="w-[98.5%]">
                                            <Form.Field
                                                // required={!isView}
                                                control={Checkbox}
                                                name="canFav"
                                                onChange={this.onChange}
                                                checked={canFav}
                                                placeholder={t('settings.canFav')}
                                                label={t('settings.canFav')}
                                                disabled={isView}
                                            ></Form.Field>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-[50%]">
                                    <p className="titleField bold">{t('settings.uploadIcon')}</p>
                                    {
                                        (isView || isUpdate) && !fileBase64 &&
                                        <Image Image src={`${CORE_API_ENDPOINT}/image/menu/${id ? id : ""}`} className='!max-w-[100px]' />
                                    }
                                    {
                                        fileBase64 &&
                                        <Image Image src={fileBase64} className='!max-w-[100px]' />

                                    }
                                    {
                                        !isView &&
                                        <UploadSingleFile
                                            setData={this.onUploadFile}
                                            noShowButton={true}
                                        />
                                    }
                                    {
                                        (fileBase64 || fileBase64.trim() !== "") &&
                                        <div className="!flex items-center !mb-0 mt-4">
                                            <Button className="add baseBtn !bg-red-600 !ml-0" onClick={this.clearUploadFile}>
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

                        </Form>
                        <br></br>
                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={!redirectUrl || !menuTypeId || !nameEn || !(nameEn.trim() !== "") || !nameTh || !(nameTh.trim() !== "")}
                            backFn={backFn}
                        />

                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewFormMenu.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false,
}
export default translate(ViewFormMenu)