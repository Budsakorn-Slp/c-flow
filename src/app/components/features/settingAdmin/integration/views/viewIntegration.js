import React from 'react'
import { translate } from "react-switch-lang";
import { Accordion, Form, Input, Icon } from "semantic-ui-react";
import FalseActionButton from "../../../share/button/falseActionButton";
import TrueActionButton from '../../../share/button/trueActionButton';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

class ViewIntegration extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            datas: this.props.datas,
            isUpdateService: ""
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        if (name === "canFav") {
            newValue = checked
        }
        this.setState({ [name]: newValue })
    }

    onChangeDatas = (e, { name, value, id }) => {
        const { datas } = this.state
        let newDatas = [...datas]
        if (newDatas[id]) {
            newDatas[id][name] = value
        }
        this.setState({ datas: newDatas })
    }

    handleClick = (body, newIntegration = false) => {
        const { activeIndex } = this.state
        const serviceName = body && body.serviceName ? body.serviceName : ""
        let value = ""
        if (newIntegration && activeIndex !== 0) {
            value = 0
        } else if (activeIndex !== serviceName) {
            value = serviceName
        }
        this.setState({ activeIndex: value, isUpdateService: "" })
        // this.setState((prevState) => ({ activeIndex: !prevState.activeIndex }))
    }

    bodyFormat = (data) => {
        const { serviceName, access_token, expires_on, refresh_token
            , id_token, authority, clientId, clientSecret, redirectUri
            , scopes, tanantId, resource } = data
        return {
            serviceName: serviceName ? serviceName : "",
            access_token: access_token ? access_token : "",
            expires_on: expires_on ? expires_on : "",
            refresh_token: refresh_token ? refresh_token : "",
            id_token: id_token ? id_token : "",
            clientId: clientId ? clientId : "",
            authority: authority ? authority : "",
            clientSecret: clientSecret ? clientSecret : "",
            redirectUri: redirectUri ? [redirectUri] : [],
            scopes: scopes ? [scopes] : "",
            tanantId: tanantId ? tanantId : "",
            resource: resource ? resource : ""
        }

    }

    submitCreate = () => {
        // const { updateIntegrationInfo } = this.props
        // const { serviceName, access_token, expires_on, refresh_token
        //     , id_token, authority, clientId, clientSecret, redirectUri
        //     , scopes, tanantId, resource } = this.state

        console.log("submitCreate", this.bodyFormat(this.state))
        // updateIntegrationInfo(this.bodyFormat(this.state), this.actionNew)
        this.submitData(this.bodyFormat(this.state))
    }

    updateInfo = (body) => {
        this.submitData(this.bodyFormat(body))
    }

    submitData = (body) => {
        const { updateIntegrationInfo } = this.props
        updateIntegrationInfo((body), this.actionNew)
    }

    actionNew = (res) => {
        const { loadIntegrationInfo } = this.props
        if (res && res.result) {
            loadIntegrationInfo(this.actionSetDatas)
        }
    }

    actionSetDatas = (res) => {
        if (res && res.result) {
            this.setState({ datas: res.datas, isUpdateService: "", activeIndex: "" })
        }
    }

    checkConnectO365 = () => {
        const { checkConnectO365 } = this.props
        checkConnectO365(this.actionCheckResult)
    }

    checkConnectAX = () => {
        const { checkConnectAX } = this.props
        checkConnectAX(this.actionCheckResult)
    }

    actionCheckResult = (res) => {
        const { t } = this.props
        if (res && res.result) {
            toast.success(t('Status OK.'), {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        } else if (res && res.errors && Array.isArray(res.errors) && res.errors.length > 0) {
            toast.error(res.errors[0] && res.errors[0].message ? res.errors[0].message : "", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        } else {
            toast.error(t('common.somethingWrong'), {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        }
    }
    // formIntegration = (body, )

    render() {
        const { t, isView, title, } = this.props
        const { serviceName, access_token, expires_on, refresh_token
            , id_token, authority, clientId, clientSecret, redirectUri
            , scopes, tanantId, resource, datas, activeIndex
            , isUpdateService } = this.state
        console.log("this.props", this.props)
        console.log("this.state", this.state)
        return (
            <React.Fragment>
                <ToastContainer
                    position="top-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                />
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-black text-4xl">{title}</div>
                        <hr className="my-4" />
                        {/* <br></br> */}
                        <Accordion fluid styled>
                            <Form>
                                {
                                    Array.isArray(datas) && datas.length > 0 &&
                                    datas.map((b, i) => {
                                        const serviceValue = b.serviceName ? b.serviceName : ""
                                        return <React.Fragment>
                                            <Accordion.Title
                                                active={activeIndex === serviceValue}
                                                index={i + 1}
                                                onClick={() => this.handleClick(b)}
                                            >
                                                <Icon name='dropdown' />
                                                {b.serviceName ? b.serviceName : ""}
                                            </Accordion.Title>
                                            <Accordion.Content active={activeIndex === serviceValue}>
                                                <div className="flex justify-between">
                                                    <div className="w-[33.3%]">
                                                        {/* 50% */}
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="serviceName"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.serviceName}
                                                                    id={i}
                                                                    placeholder={t('settings.serviceName')}
                                                                    label={t('settings.serviceName')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="access_token"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.access_token}
                                                                    id={i}
                                                                    placeholder={t('settings.access_token')}
                                                                    label={t('settings.access_token')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="expires_on"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.expires_on}
                                                                    id={i}
                                                                    placeholder={t('settings.expires_on')}
                                                                    label={t('settings.expires_on')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="refresh_token"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.refresh_token}
                                                                    id={i}
                                                                    placeholder={t('settings.refresh_token')}
                                                                    label={t('settings.refresh_token')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="w-[33.3%]">
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="id_token"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.id_token}
                                                                    id={i}
                                                                    placeholder={t('settings.id_token')}
                                                                    label={t('settings.id_token')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="authority"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.authority}
                                                                    id={i}
                                                                    placeholder={t('settings.authority')}
                                                                    label={t('settings.authority')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="clientId"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.clientId}
                                                                    id={i}
                                                                    placeholder={t('settings.clientId')}
                                                                    label={t('settings.clientId')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="clientSecret"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.clientSecret}
                                                                    id={i}
                                                                    placeholder={t('settings.clientSecret')}
                                                                    label={t('settings.clientSecret')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                    type={"password"}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="w-[33.3%]">
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="redirectUri"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.redirectUri}
                                                                    id={i}
                                                                    placeholder={t('settings.redirectUri')}
                                                                    label={t('settings.redirectUri')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="scopes"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.scopes}
                                                                    id={i}
                                                                    placeholder={t('settings.scopes')}
                                                                    label={t('settings.scopes')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="tanantId"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.tanantId}
                                                                    id={i}
                                                                    placeholder={t('settings.tanantId')}
                                                                    label={t('settings.tanantId')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between py-3">
                                                            <div className="w-[90%]">
                                                                {/* 49.5 */}
                                                                <Form.Field
                                                                    required={!isView}
                                                                    control={Input}
                                                                    name="resource"
                                                                    onChange={this.onChangeDatas}
                                                                    value={b.resource}
                                                                    id={i}
                                                                    placeholder={t('settings.resource')}
                                                                    label={t('settings.resource')}
                                                                    disabled={!(isUpdateService === serviceValue)}
                                                                ></Form.Field>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex justify-center">


                                                    {
                                                        isUpdateService === serviceValue ?
                                                            <React.Fragment>
                                                                < TrueActionButton
                                                                    text={t('common.submit')}
                                                                    submitData={() => this.updateInfo(b)}
                                                                />
                                                                <FalseActionButton
                                                                    // backFn={backFn}
                                                                    backFn={() => this.setState({ isUpdateService: "" })}
                                                                />
                                                            </React.Fragment>
                                                            :
                                                            <React.Fragment>

                                                                <TrueActionButton
                                                                    text={t('common.update')}
                                                                    submitData={() => this.setState({ isUpdateService: serviceValue })}
                                                                />
                                                                {
                                                                    serviceValue === "o365" &&
                                                                    <TrueActionButton
                                                                        text={t('common.checkConnectO365')}
                                                                        submitData={this.checkConnectO365}
                                                                    />
                                                                }
                                                                {
                                                                    serviceValue === "ax" &&
                                                                    <TrueActionButton
                                                                        text={t('common.checkConnectAX')}
                                                                        submitData={this.checkConnectAX}
                                                                    />
                                                                }
                                                            </React.Fragment>
                                                    }
                                                </div>
                                            </Accordion.Content>
                                        </React.Fragment>
                                    })
                                }
                                <React.Fragment>
                                    <Accordion.Title
                                        active={activeIndex === 0}
                                        index={0}
                                        onClick={() => this.handleClick({}, true)}
                                    >
                                        <Icon name='dropdown' />
                                        {t('settings.createNewIntegration')}
                                    </Accordion.Title>
                                    <Accordion.Content active={activeIndex === 0}>
                                        <div className="flex justify-between">
                                            <div className="w-[33.3%]">
                                                {/* 50% */}
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="serviceName"
                                                            onChange={this.onChange}
                                                            value={serviceName}
                                                            placeholder={t('settings.serviceName')}
                                                            label={t('settings.serviceName')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="access_token"
                                                            onChange={this.onChange}
                                                            value={access_token}
                                                            placeholder={t('settings.access_token')}
                                                            label={t('settings.access_token')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="expires_on"
                                                            onChange={this.onChange}
                                                            value={expires_on}
                                                            placeholder={t('settings.expires_on')}
                                                            label={t('settings.expires_on')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="refresh_token"
                                                            onChange={this.onChange}
                                                            value={refresh_token}
                                                            placeholder={t('settings.refresh_token')}
                                                            label={t('settings.refresh_token')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-[33.3%]">
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="id_token"
                                                            onChange={this.onChange}
                                                            value={id_token}
                                                            placeholder={t('settings.id_token')}
                                                            label={t('settings.id_token')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="authority"
                                                            onChange={this.onChange}
                                                            value={authority}
                                                            placeholder={t('settings.authority')}
                                                            label={t('settings.authority')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="clientId"
                                                            onChange={this.onChange}
                                                            value={clientId}
                                                            placeholder={t('settings.clientId')}
                                                            label={t('settings.clientId')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="clientSecret"
                                                            onChange={this.onChange}
                                                            value={clientSecret}
                                                            placeholder={t('settings.clientSecret')}
                                                            label={t('settings.clientSecret')}
                                                            // disabled={isView || activeIndex === 0}
                                                            type={"password"}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-[33.3%]">
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="redirectUri"
                                                            onChange={this.onChange}
                                                            value={redirectUri}
                                                            placeholder={t('settings.redirectUri')}
                                                            label={t('settings.redirectUri')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="scopes"
                                                            onChange={this.onChange}
                                                            value={scopes}
                                                            placeholder={t('settings.scopes')}
                                                            label={t('settings.scopes')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="tanantId"
                                                            onChange={this.onChange}
                                                            value={tanantId}
                                                            placeholder={t('settings.tanantId')}
                                                            label={t('settings.tanantId')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between py-3">
                                                    <div className="w-[90%]">
                                                        {/* 49.5 */}
                                                        <Form.Field
                                                            required={!isView}
                                                            control={Input}
                                                            name="resource"
                                                            onChange={this.onChange}
                                                            value={resource}
                                                            placeholder={t('settings.resource')}
                                                            label={t('settings.resource')}
                                                        // disabled={isView || activeIndex === 0}
                                                        ></Form.Field>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex justify-center">
                                            <TrueActionButton
                                                text={"create"}
                                                submitData={this.submitCreate}
                                            />
                                        </div>
                                    </Accordion.Content>
                                </React.Fragment>


                            </Form>
                        </Accordion>
                        <br></br>
                        <div className="flex justify-center">
                            {
                                // !isView &&
                                // <TrueActionButton
                                //     submitData={this.submitData}
                                // valueCheckButton={!redirectUrl || !menuTypeId || !nameEn || !(nameEn.trim() !== "") || !nameTh || !(nameTh.trim() !== "")}
                                // />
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

                            {/* <FalseActionButton
                                backFn={backFn}
                            /> */}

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

export default translate(ViewIntegration)