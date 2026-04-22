import React from "react";
import { translate } from "react-switch-lang";
import { Checkbox, Form, Input } from "semantic-ui-react";
import TrueActionButton from "../../../share/button/trueActionButton";
import FalseActionButton from "../../../share/button/falseActionButton";
import { validateEmail } from "../../../../../share/constant";


class ViewFormVender extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.props.data
        }
    }

    onChange = (e, { name, value }) => {
        let newValue = value
        if (name === "email") {
            newValue = validateEmail(value)
        }
        this.setState({ [name]: newValue })
    }

    submitData = () => {
        const { code, fullnameEn, fullnameTh, contactName, address
            , email, taxId, description, isCashPayment, isPerson
            , personOptions } = this.state
        let body = {
            code: code,
            fullnameEn: fullnameEn,
            fullnameTh: fullnameTh,
            contactName: contactName,
            address: address,
            email: email,
            taxId: taxId,
            description: description,
            isCashPayment: isCashPayment,
            isPerson: isPerson,
            personOptions: personOptions

        }
        this.props.submitData(body)
    }

    render() {
        const { t, isView, title, backFn, personMasterOptions } = this.props
        const { code, fullnameEn, fullnameTh, contactName, address
            , email, taxId, description, isCashPayment, isPerson
            , personOptions } = this.state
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
                                        name="fullnameEn"
                                        onChange={this.onChange}
                                        value={fullnameEn}
                                        placeholder={t('settings.fullnameEn')}
                                        label={t('settings.fullnameEn')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="fullnameTh"
                                        onChange={this.onChange}
                                        value={fullnameTh}
                                        placeholder={t('settings.fullnameTh')}
                                        label={t('settings.fullnameTh')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="contactName"
                                        onChange={this.onChange}
                                        value={contactName}
                                        placeholder={t('settings.contactName')}
                                        label={t('settings.contactName')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required={!isView}
                                        control={Input}
                                        name="address"
                                        onChange={this.onChange}
                                        value={address}
                                        placeholder={t('settings.address')}
                                        label={t('settings.address')}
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
                                        required={!isView}
                                        control={Input}
                                        name="taxId"
                                        onChange={this.onChange}
                                        value={taxId}
                                        placeholder={t('settings.taxId')}
                                        label={t('settings.taxId')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field

                                        control={Checkbox}
                                        name="description"
                                        onChange={this.onChange}
                                        checked={description}
                                        placeholder={t('settings.description')}
                                        label={t('settings.description')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field

                                        control={Checkbox}
                                        name="isCashPayment"
                                        onChange={this.onChange}
                                        checked={isCashPayment}
                                        placeholder={t('settings.isCashPayment')}
                                        label={t('settings.isCashPayment')}
                                        disabled={isView}
                                    ></Form.Field>
                                </div>
                            </div>
                            <div className="flex justify-between py-3">
                                <div className="w-[49.5%]">
                                    <Form.Field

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
                        <div className="flex justify-center">
                            {
                                !isView &&
                                <TrueActionButton
                                    submitData={this.submitData}
                                    valueCheckButton={!fullnameEn || !(fullnameEn.trim() !== "") || !fullnameTh || !(fullnameTh.trim() !== "")}
                                />
                                // <Button onClick={this.submitData} className="btnBlue baseBtn" disabled={!nameTh || !(nameTh.trim() !== "") || !nameEn || !(nameEn.trim() !== "")}>
                                //     <div className="wrapperIconBtn">
                                //         <Icon path={mdiCheck} size={1.2} />
                                //     </div>
                                //     <div className="wrapperContentBtn textBtn">{t('common.save')}</div>
                                //     <div className="wrapperContentBtn lastIconBtn">
                                //         <Icon path={mdiChevronRight} size={1.5} />
                                //     </div>
                                // </Button>
                            }

                            <FalseActionButton
                                backFn={backFn}
                            />

                            {/* <Button className="btnGray baseBtn" onClick={backFn}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiArrowLeft} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn">{t('common.back')}</div>
                                <div className="wrapperContentBtn lastIconBtn">
                                    <Icon path={mdiChevronRight} size={1.5} />
                                </div>
                            </Button> */}
                        </div>
                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewFormVender.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewFormVender)