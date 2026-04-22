import React from "react";
import { translate } from "react-switch-lang";
import { Form, Input } from "semantic-ui-react";
import ButtonFooter from "../../../component/buttonFooter";


class ViewFormProjectStrategicObj extends React.Component {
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
        const { code, nameEn, nameTh, descriptionTh, descriptionEn } = this.state
        let body = {
            code: code,
            nameTh: nameTh,
            nameEn: nameEn,
            descriptionTh: descriptionTh,
            descriptionEn: descriptionEn
        }
        this.props.submitData(body)
    }

    render() {
        const { t, isView, title, backFn } = this.props
        const { code, nameEn, nameTh, descriptionTh, descriptionEn } = this.state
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
                                        name="code"
                                        onChange={this.onChange}
                                        value={code}
                                        placeholder={t('settings.code')}
                                        label={t('settings.code')}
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
                                        name="descriptionEn"
                                        onChange={this.onChange}
                                        value={descriptionEn}
                                        placeholder={t('settings.descriptionEn')}
                                        label={t('settings.descriptionEn')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            
                            <br></br>

                        </Form>
                        <br></br>
                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={!code || !(code.trim() !== "") || !nameTh || !(nameTh.trim() !== "")|| !nameEn || !(nameEn.trim() !== "") || !descriptionTh || !(descriptionTh.trim() !== "") || !descriptionEn || !(descriptionEn.trim() !== "")}
                            backFn={backFn}
                        />

                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewFormProjectStrategicObj.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormProjectStrategicObj)