import React from "react";
import { translate } from "react-switch-lang";
import { Checkbox, Form, Input } from "semantic-ui-react";
import ButtonFooter from "../../component/buttonFooter";


class ViewFormPurchasePersonOption extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.props.data
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        if (name === "isPerson") {
            newValue = checked
        }
        this.setState({ [name]: newValue })
    }

    submitData = () => {
        const { nameEn, nameTh, isPerson } = this.state
        let body = {
            nameEn: nameEn,
            nameTh: nameTh,
            isPerson: isPerson
        }
        this.props.submitData(body)
    }

    render() {
        const { t, isView, title, backFn } = this.props
        const { nameEn, nameTh, isPerson } = this.state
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
                                        required={!isView}
                                        control={Checkbox}
                                        name="isPerson"
                                        onChange={this.onChange}
                                        checked={isPerson}
                                        placeholder={t('settings.isPerson')}
                                        label={t('settings.isPerson')}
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

ViewFormPurchasePersonOption.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormPurchasePersonOption)