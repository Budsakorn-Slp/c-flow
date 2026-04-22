import React from "react";
import { translate } from "react-switch-lang";
import { Form, Image, Input } from "semantic-ui-react";

import UploadSingleFile from "../../../share/uploadSingleFile";
import ButtonFooter from "../../component/buttonFooter";
import { CORE_API_ENDPOINT } from "../../../../../../lib";


class ViewFormSocial extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.props.data
        }
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
    }

    submitData = () => {
        const { name, description, refUrl, base64 } = this.state
        let body = {
            name: name,
            description: description,
            refUrl: refUrl,
            base64: base64 ? base64 : ""
        }
        this.props.submitData(body)
    }

    onUploadFile = (file) => {
        console.log("onUploadFile", file)
        if (file && file.base64) {
            this.setState({ base64: file.base64, })
        }
    }

    render() {
        const { t, isView, title, backFn } = this.props
        const { id, name, description, refUrl, base64 } = this.state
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
                                        name="name"
                                        onChange={this.onChange}
                                        value={name}

                                        placeholder={t('settings.name')}
                                        label={t('settings.name')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        // required={!isView}
                                        control={Input}
                                        name="description"
                                        onChange={this.onChange}
                                        value={description}
                                        placeholder={t('settings.description')}
                                        label={t('settings.description')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="refUrl"
                                        onChange={this.onChange}
                                        value={refUrl}
                                        placeholder={t('settings.refUrl')}
                                        label={t('settings.refUrl')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>

                            <div className="flex justify-between py-3 uploadForm">
                                <div className="w-[60.5%]">
                                    <p className="titleField bold">{t('settings.socialImage')}</p>

                                    {
                                        !isView &&
                                        <UploadSingleFile
                                            setData={this.onUploadFile}
                                            noShowButton={true}
                                        />
                                    }
                                </div>
                            </div>


                            {
                                base64 ?
                                    <Image Image src={`${base64}`} className='!max-w-[100px]' />
                                    :
                                    id && <Image Image src={`${CORE_API_ENDPOINT}/image/social/${id}`} className='!max-w-[100px]' />
                                    
                            }
                            


                        </Form>
                        <br></br>
                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={!name || !(name.trim() !== "") || !refUrl || !(refUrl.trim() !== "")}
                            backFn={backFn}
                        />

                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewFormSocial.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormSocial)