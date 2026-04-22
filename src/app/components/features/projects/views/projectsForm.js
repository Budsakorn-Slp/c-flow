import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { checkArrayAlready, generateCodeDocument, generateStatusDocument } from '../../../../constant'
import dayjs from 'dayjs'
import CustomTable from '../../share/customTable'
import { Form, Input, Select } from 'semantic-ui-react'
import TextEditor from '../../share/components/textEditor'
import MemberSelection from '../../share/components/memberSelection'
import ApprovalFlowSelection from '../../share/components/approvalFlowSelection'

class ProjectsForm extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            canEdit: true,
            projectName: '',
            projectBudgetValue: 0,
            isNewProject: true,
            projectRevisionDescription: '',
            projectRevision: '0',
            strategicObjId: '',
            projectStartDate: dayjs().format('YYYY-MM-DD'),
            projectEndDate: dayjs().format('YYYY-MM-DD'),
            projectTotalDay: 0,
            projectDescription: '',
            projectObjective: '',
            projectKeyResult: '',
            projectScope: '',
            projectRisks: '',
            projectDeliverable: '',
            projectBudget: '',
            projectStakeholder: '',
            isSetDefault: true,
            setDataApprovalFlow: [],
            members: [],
            refProjectId: ''
        }
    }
    onChangeEditor = (value, name) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChange = (e, { value, name }) => {
        const { updateProjectsList } = this.props
        if (name === 'refProjectId') {
            let data = updateProjectsList.filter((val) => val.id === value)
            if (checkArrayAlready(data)) data = data[0]
            let revisionNumber = data ? parseInt(data.projectRevision, 10) + 1 : 0
            revisionNumber = revisionNumber.toString()
            this.setState(
                {
                    projectName: data ? data.projectName : '',
                    projectBudgetValue: data ? data.projectBudgetValue : 0,
                    projectRevision: revisionNumber,
                    projectRevisionDescription: data ? data.projectRevisionDescription : '',
                    strategicObjId: data ? (data.strategicObjId ? data.strategicObjId.id : null) : null,
                    projectStartDate: data ? dayjs(data.projectStartDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
                    projectEndDate: data ? dayjs(data.projectEndDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
                    projectTotalDay: data ? data.projectTotalDay : '',
                    members: data ? data.members : [],
                    projectDescription: data ? data.projectDescription : '',
                    projectObjective: data ? data.projectObjective : '',
                    projectKeyResult: data ? data.projectKeyResult : '',
                    projectScope: data ? data.projectScope : '',
                    projectRisks: data ? data.projectRisks : '',
                    projectDeliverable: data ? data.projectDeliverable : '',
                    projectBudget: data ? data.projectBudget : '',
                    projectStakeholder: data ? data.projectStakeholder : '',
                    refProjectId: data ? data.refProjectId : '',
                    documentNo: data ? data.documentNo : ''
                },
                () => {
                    this.onReceiveDataButton()
                }
            )
            console.log('data', data)
        }
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeDate = (e, { value, name }) => {
        this.setState({ [name]: value }, () => {
            this.setDateRange()
            this.onReceiveDataButton()
        })
    }
    setDateRange = () => {
        const { projectStartDate, projectEndDate } = this.state
        const dateRange = dayjs(projectEndDate).diff(dayjs(projectStartDate), 'day')
        this.setState({ projectTotalDay: dateRange })
    }
    memberSelectionUser = (users) => {
        let updateUser = []
        checkArrayAlready(users) &&
            users.forEach((element) => {
                let body = {
                    userId: element.userId,
                    memberRoleId: element.memberRoleId,
                    fullNameTH: element.user.fullNameTH,
                    fullNameEN: element.user.fullNameEN,
                    empId: element.user.empId
                }
                updateUser.push(body)
            })
        this.setState({ members: updateUser }, () => {
            this.onReceiveDataButton()
        })
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    setDefaultData = () => {
        const { documentByID, isCreate } = this.props
        let isDataDocument = !isCreate && documentByID && documentByID.document
        this.setDateRange()
        this.setState(
            {
                isSetDefault: false,
                projectName: isDataDocument ? documentByID.document.projectName : '',
                projectBudgetValue: isDataDocument ? documentByID.document.projectBudgetValue : 0,
                projectRevision: isDataDocument ? documentByID.document.projectRevision : '0',
                projectRevisionDescription: isDataDocument ? documentByID.document.projectRevisionDescription : '',
                strategicObjId: isDataDocument ? documentByID.document.strategicObjId : '',
                projectStartDate: isDataDocument ? dayjs(documentByID.document.projectStartDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
                projectEndDate: isDataDocument ? dayjs(documentByID.document.projectEndDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
                projectTotalDay: isDataDocument ? documentByID.document.projectTotalDay : '',
                members: isDataDocument ? documentByID.document.members : [],
                projectDescription: isDataDocument ? documentByID.document.projectDescription : '',
                projectObjective: isDataDocument ? documentByID.document.projectObjective : '',
                projectKeyResult: isDataDocument ? documentByID.document.projectKeyResult : '',
                projectScope: isDataDocument ? documentByID.document.projectScope : '',
                projectRisks: isDataDocument ? documentByID.document.projectRisks : '',
                projectDeliverable: isDataDocument ? documentByID.document.projectDeliverable : '',
                projectBudget: isDataDocument ? documentByID.document.projectBudget : '',
                projectStakeholder: isDataDocument ? documentByID.document.projectStakeholder : '',
                refProjectId: isDataDocument ? documentByID.document.refProjectId : '',
                isNewProject: isDataDocument ? documentByID.document.isNewProject : true,
                canEdit: !isCreate && documentByID ? documentByID.canEdit : true
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id ||
            (!this.props.isCreate ? this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setDefaultData()
        }
    }
    render() {
        const { t, projectMemberRole, isCreate, allUser, documentByID, document, updateProjectStrategic, updateProjectsList } = this.props
        console.log('updateProjectsList >>', updateProjectsList)
        const {
            canEdit,
            projectName,
            projectBudgetValue,
            isNewProject,
            projectRevisionDescription,
            projectRevision,
            strategicObjId,
            projectStartDate,
            projectEndDate,
            projectTotalDay,
            projectDescription,
            projectObjective,
            projectKeyResult,
            projectScope,
            projectRisks,
            projectDeliverable,
            projectBudget,
            projectStakeholder,
            isSetDefault,
            refProjectId,
            members
        } = this.state
        if (isSetDefault) this.setDefaultData()
        return (
            <Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <Form>
                            <Form.Group widths="equal">
                                <Form.Field
                                    control={Input}
                                    label={t('projects.projectName')}
                                    placeholder={t('projects.projectName')}
                                    name="projectName"
                                    value={projectName}
                                    onChange={this.onChange}
                                    disabled={!canEdit}
                                    autoComplete={'off'}
                                    required
                                />
                                <Form.Field
                                    control={Input}
                                    label={t('projects.budget')}
                                    placeholder={t('projects.budget')}
                                    name="projectBudgetValue"
                                    value={projectBudgetValue}
                                    type={'number'}
                                    onChange={this.onChange}
                                    disabled={!canEdit}
                                    autoComplete={'off'}
                                    min="0"
                                    required
                                />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.typeofRequest')}</label>
                                <div className="!flex items-center">
                                    <Form.Field
                                        label={t('projects.newCreate')}
                                        control="input"
                                        type="radio"
                                        name={t('projects.typeofRequest')}
                                        className="!mr-4"
                                        defaultChecked={isNewProject === true}
                                        onClick={() => this.setState({ isNewProject: true })}
                                        disabled={!canEdit || !isCreate}
                                    />
                                    <Form.Field
                                        label={t('projects.revision')}
                                        control="input"
                                        type="radio"
                                        name={t('projects.typeofRequest')}
                                        defaultChecked={isNewProject === false}
                                        onClick={() => this.setState({ isNewProject: false })}
                                        disabled={!canEdit || !isCreate}
                                    />
                                </div>
                            </Form.Group>
                            {!isNewProject && isCreate && (
                                <div className="flex flex-col">
                                    <Form.Group widths="equal">
                                        <Form.Field
                                            control={Select}
                                            label={t('projects.revisionId')}
                                            placeholder={t('projects.revisionId')}
                                            name="refProjectId"
                                            value={refProjectId}
                                            onChange={this.onChange}
                                            disabled={!canEdit}
                                            autoComplete={'off'}
                                            className="!h-[40px]"
                                            options={updateProjectsList}
                                            search
                                        />
                                    </Form.Group>
                                    <hr className="my-5 w-full h-[2px] border-0 bg-transparent  opacity-25 " />
                                    <Form.Group widths="equal">
                                        <Form.Field
                                            control={Input}
                                            label={t('projects.revisionNumber')}
                                            placeholder={t('projects.revisionNumber')}
                                            name="projectRevision"
                                            value={projectRevision}
                                            disabled
                                            autoComplete={'off'}
                                            className="!w-[10%]"
                                        />

                                        <Form.Field
                                            control={Input}
                                            label={t('projects.revisionNote')}
                                            placeholder={t('projects.revisionNote')}
                                            name="projectRevisionDescription"
                                            value={projectRevisionDescription}
                                            onChange={this.onChange}
                                            disabled={!canEdit}
                                            autoComplete={'off'}
                                        />
                                    </Form.Group>
                                </div>
                            )}
                            <Form.Group widths="equal">
                                <Form.Field
                                    control={Select}
                                    label={t('projects.StrategicObjective')}
                                    placeholder={t('projects.StrategicObjective')}
                                    name="strategicObjId"
                                    value={strategicObjId}
                                    onChange={this.onChange}
                                    disabled={!canEdit}
                                    autoComplete={'off'}
                                    className="!h-[40px]"
                                    options={updateProjectStrategic}
                                />
                            </Form.Group>
                            <hr className="my-10 w-full h-[2px] border-0 bg-transparent  opacity-25 " />
                            <Form.Group widths="equal">
                                <Form.Field
                                    control={Input}
                                    label={t('projects.startDate')}
                                    type="date"
                                    name="projectStartDate"
                                    value={projectStartDate}
                                    onChange={this.onChangeDate}
                                    disabled={!canEdit}
                                />
                                <Form.Field
                                    control={Input}
                                    label={t('projects.endDate')}
                                    type="date"
                                    name="projectEndDate"
                                    value={projectEndDate}
                                    onChange={this.onChangeDate}
                                    disabled={!canEdit}
                                />
                                <Form.Field
                                    control={Input}
                                    label={t('projects.processing')}
                                    placeholder={t('projects.processing')}
                                    name="projectTotalDay"
                                    value={projectTotalDay}
                                    disabled
                                />
                            </Form.Group>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            <MemberSelection
                                users={this.props.allUser}
                                members={
                                    checkArrayAlready(members)
                                        ? members
                                        : !isCreate && documentByID && documentByID.document
                                        ? documentByID.document.members
                                        : []
                                }
                                memberSelectionUser={this.memberSelectionUser}
                                projectMemberRole={projectMemberRole}
                                canEdit={canEdit}
                            />
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            <Form.Group grouped>
                                <label>{t('projects.reasonsForUndertakingTheProject')}</label>
                                <TextEditor
                                    name="projectDescription"
                                    value={projectDescription}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit}
                                />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.objective')}</label>
                                <TextEditor
                                    name="projectObjective"
                                    value={projectObjective}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit}
                                />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.keyResult')}</label>
                                <TextEditor
                                    name="projectKeyResult"
                                    value={projectKeyResult}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit}
                                />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.inScopeAndOutOfScope')}</label>
                                <TextEditor name="projectScope" value={projectScope} onChangeEditor={this.onChangeEditor} disabled={!canEdit} />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.projectRisksAndConstraints')}</label>
                                <TextEditor name="projectRisks" value={projectRisks} onChangeEditor={this.onChangeEditor} disabled={!canEdit} />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.deliverables')}</label>
                                <TextEditor
                                    name="projectDeliverable"
                                    value={projectDeliverable}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit}
                                />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.budgetProject')}</label>
                                <TextEditor name="projectBudget" value={projectBudget} onChangeEditor={this.onChangeEditor} disabled={!canEdit} />
                            </Form.Group>
                            <Form.Group grouped>
                                <label>{t('projects.keyStakeholders')}</label>
                                <TextEditor
                                    name="projectStakeholder"
                                    value={projectStakeholder}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit}
                                />
                            </Form.Group>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            <ApprovalFlowSelection
                                isCreate={isCreate}
                                users={allUser}
                                documentData={documentByID}
                                approvalFlow={document}
                                setUserApprovalList={this.setUserApprovalList}
                            />
                        </Form>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(ProjectsForm)
