import React from "react";
import { translate } from "react-switch-lang";
import { Checkbox, Form, Input } from "semantic-ui-react";
import ButtonFooter from "../../component/buttonFooter";


class ViewFormAssetType extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.props.data
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        if (name === "isAsset") {
            newValue = checked
        }
        this.setState({ [name]: newValue })
    }

    submitData = () => {
        const { code, nameEn, nameTh, isAsset } = this.state
        let body = {
            code: code,
            nameEn: nameEn,
            nameTh: nameTh,
            isAsset: isAsset
        }
        this.props.submitData(body)
    }

    render() {
        const { t, isView, title, backFn } = this.props
        const { code, nameEn, nameTh, isAsset } = this.state
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-black text-4xl">{title}</div>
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

                                        control={Checkbox}
                                        name="isAsset"
                                        onChange={this.onChange}
                                        checked={isAsset}
                                        placeholder={t('settings.isAsset')}
                                        label={t('settings.isAsset')}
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
                            conditionCheck={!nameTh || !(nameTh.trim() !== "") || !nameEn || !(nameEn.trim() !== "")}
                            backFn={backFn}
                        />

                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewFormAssetType.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormAssetType)