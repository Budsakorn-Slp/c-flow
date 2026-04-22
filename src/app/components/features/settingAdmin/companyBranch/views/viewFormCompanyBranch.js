import React from 'react'
import { translate } from 'react-switch-lang'
import { Form, Input } from 'semantic-ui-react'
import UserManageControllers from '../../../share/userManage/controllers/userManageControllers'
import ButtonFooter from '../../component/buttonFooter'
import TextEditor from '../../../../features/share/components/textEditor'
import '../../../../scss/companyBranch/viewFormCompanyBranch.scss'
class ViewFormCompanyBranch extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            users: this.props.data && this.props.data.okrAdmins ? this.props.data.okrAdmins : [],
            isDefault: true,
            companyBranchData: {},
            code: '',
            nameEn: '',
            nameTh: '',
            descriptionEn: '',
            descriptionTh: '',
            companyDescriptionEn: '',
            companyDescriptionTh: '',
        }
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    
    onChangeEditorEn = (value) => {
        this.setState({ companyDescriptionEn: value });
    }
    
    onChangeEditorTh = (value) => {

        this.setState({ companyDescriptionTh: value })
    }

    submitData = () => {
        const { isOkrSettings } = this.props
        const { code, nameEn, nameTh, descriptionEn, descriptionTh, companyDescriptionEn, companyDescriptionTh, users, userId} = this.state
        let body = {}
        if (isOkrSettings) {
            let arraySubmit =
            Array.isArray(users) && users.length > 0
                    ? users.map((b, i) => {
                          return {
                              userId: b.id ? b.id : '',
                              canCreateOkr: b.canCreateOkr ? b.canCreateOkr : false,
                              canEditOkr: b.canEditOkr ? b.canEditOkr : false,
                              canDeleteOkr: b.canDeleteOkr ? b.canDeleteOkr : false,
                              canChangeProgressOkr: b.canChangeProgressOkr ? b.canChangeProgressOkr : false
                          }
                      }) 
                    : []
                    body = {
                        users: arraySubmit,
                    }
        } else {
            body = {
                users: users,
                userId: userId,
                code: code,
                nameEn: nameEn,
                nameTh: nameTh,
                descriptionEn: descriptionEn ? descriptionEn : '',
                descriptionTh: descriptionTh ? descriptionTh : '',
                companyDescriptionEn: companyDescriptionEn ? companyDescriptionEn : '',
                companyDescriptionTh: companyDescriptionTh ? companyDescriptionTh : '',
            }
        }
        console.log("submitData12333333333", body)
        this.props.submitData(body)
    }

    autoCreateBody = (datas) => {
        console.log('Received user data:', datas);
        this.setState({ users: datas })
    }

    setData = () => {
        const { data } = this.props
        if(data){
        this.setState({
            users: data.Array,
            code: data.code,
            nameEn: data.nameEn,
            nameTh: data.nameTh,
            descriptionEn: data.descriptionEn,
            descriptionTh: data.descriptionTh,
            companyDescriptionEn: data.companyDescriptionEn,
            companyDescriptionTh: data.companyDescriptionTh,
            isDefault: false
        })
    }
    else this.setState({
        users: [],
        code: '',
        nameEn: '',
        nameTh: '',
        descriptionEn: '',
        descriptionTh: '',
        companyDescriptionEn: '',
        companyDescriptionTh: '',
        isDefault: false
    })
    }

    render() {
        const { t, isView, title, backFn, isOkrSettings } = this.props
        const {
            code,
            nameEn,
            nameTh,
            descriptionEn,
            descriptionTh,
            users,
            isDefault,
            companyDescriptionEn,
            companyDescriptionTh,
            companyBranchData,
        } = this.state
        if (isDefault) {
            this.setData()
        }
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
                                        <div className="w-[99.5%]">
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
                                        <div className="w-[99.5%]">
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
                                        <div className="w-[99.5%]">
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
                                        <div className="w-[99.5%]">
                                            <Form.Field
                                                // required={!isView}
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
                                        <div className="w-[99.5%]">
                                            <Form.Field
                                                // required={!isView}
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
                                    <Form.Group grouped>
                                        <div className="head-job">
                                            <label>CompanyDescriptionEn</label>
                                            <TextEditor
                                                name="companyDescriptionEn"
                                                value={companyDescriptionEn}
                                                onChangeEditor={this.onChangeEditorEn}
                                                disabled={isView}
                                            />
                                            {/* <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " /> */}
                                            <label>CompanyDescriptionTh</label>
                                            <TextEditor
                                                name="companyDescriptionTh"
                                                value={companyDescriptionTh}
                                                onChangeEditor={this.onChangeEditorTh}
                                                disabled={isView}
                                            />
                                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                        </div>
                                    </Form.Group>
                                </div>

                                <div className="w-[50%]">
                                    <p className="titleField bold">{t('settings.userAdminList')}</p>
                                    <UserManageControllers
                                        autoCreateBody={this.autoCreateBody}
                                        data={users}
                                        isView={isView}
                                        isOkrSettings={isOkrSettings}
                                    />
                                </div>
                            </div>

                            <br></br>
                        </Form>
                        <br></br>
                        <ButtonFooter
                            isView={isView}
                            submitData={this.submitData}
                            conditionCheck={
                                !code || !(code.trim() !== '') || !nameEn || !(nameEn.trim() !== '') || !nameTh || !(nameTh.trim() !== '')
                            }
                            backFn={backFn}
                        />
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

ViewFormCompanyBranch.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false,
    isOkrSettings: false
}
export default translate(ViewFormCompanyBranch)
