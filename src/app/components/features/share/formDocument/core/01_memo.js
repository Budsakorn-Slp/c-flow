/* eslint-disable array-callback-return */
import React from 'react'
import { t } from 'react-switch-lang'
import { Form, Input, Select } from 'semantic-ui-react'
import { getAllCookies } from '../../../../../../lib'
import { REQUEST_STATE } from '../../../../../redux/types'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import TextEditor from '../../components/textEditor'
import { checkArrayAlready } from '../../../../../constant'
import CommentDocumentList from '../../components/commentDocumentList'

class memoView extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            requestNo: '',
            projectId: '',
            title: '',
            itValue: '',
            endReceiver: '',
            isChangeApproveFlow: false,
            yes: false,
            no: false,
            description: '',
            setDefaultValue: true,
            users: [],
            datasEnd: [],
            file: {},
            teamName: '',
            // teamID: '',
            conditionRadio: false,
            canEdit: true,
            setDataApprovalFlow: [],
            value: ''
        }
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeEditor = (value) => {
        this.setState({ description: value }, () => {
            this.onReceiveDataButton()
        })
    }
    onReceiveDataButton = (data) => {
        this.props.onReceiveDataButton(this.state)
        // this.setState({ dataReceive: this.stt })
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    setDefaultValue = () => {
        const { documentByID, isCreate, projectOption } = this.props
        const { user_id } = getAllCookies()
        let projectList =
            projectOption !== REQUEST_STATE && checkArrayAlready(projectOption)
                ? projectOption.map((val) => {
                      val.key = val.id
                      val.value = val.id
                      val.text = val.projectName
                      return val
                  })
                : []
        this.setState(
            {
                projectOptions: projectList,
                setDefaultValue: false,
                requestNo: !isCreate && documentByID && documentByID !== REQUEST_STATE ? documentByID.document.reqUserId : user_id,
                canEdit: !isCreate && documentByID && documentByID !== REQUEST_STATE ? documentByID.canEdit : true
            },
            () => {
                this.onReceiveDataButton()
            }
        )
        if (!isCreate && documentByID && documentByID !== REQUEST_STATE) {
            this.setValueByID(documentByID)
        }
    }
    setValueByID = (data) => {
        this.setState(
            {
                reqUserId: data.document.reqUserId,
                projectId: data.document.projectId,
                title: data.document.title,
                itValue: data.document.cost,
                description: data.document.description,
                isAllAcknowledge: data.document.isAllAcknowledge,
                status: data.document.status
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id ||
            (!this.props.isCreate ? this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setDefaultValue()
        }
    }
    render() {
        const { title, itValue, description, setDefaultValue, canEdit, projectId, projectOptions } = this.state
        const { allUser, document, documentByID, isCreate, canEditDocument } = this.props

        if (setDefaultValue) this.setDefaultValue()
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <Form>
                            <Form.Group widths="equal">
                                <Form.Field
                                    control={Input}
                                    label={t('core.title')}
                                    placeholder={t('core.title')}
                                    name="title"
                                    value={title}
                                    onChange={this.onChange}
                                    required
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />

                                <Form.Field
                                    control={Input}
                                    label={t('core.value')}
                                    placeholder={t('core.value')}
                                    name="itValue"
                                    value={itValue}
                                    type="number"
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            {/* <Form.Field
                                required
                                label={t('generalAdmin.description')}
                                control={TextArea}
                                placeholder={t('generalAdmin.description')}
                                rows="3"
                                name="description"
                                value={description}
                                onChange={this.onChange}
                                disabled={!canEdit}
                            /> */}
                            <Form.Group widths="equal">
                                <Form.Field
                                    control={Select}
                                    search
                                    clearable
                                    label={t('core.project')}
                                    placeholder={t('core.project')}
                                    name="projectId"
                                    value={projectId}
                                    options={projectOptions}
                                    onChange={this.onChange}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>

                            <Form.Group grouped>
                                <TextEditor
                                    title={t('generalAdmin.description')}
                                    name="description"
                                    value={description}
                                    onChangeEditor={this.onChangeEditor}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                />
                            </Form.Group>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />

                            {!isCreate && (
                                <div>
                                    <CommentDocumentList
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        isCreate={isCreate}
                                        users={allUser}
                                        documentData={documentByID}
                                        addViewer={this.addViewer}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                    <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                </div>
                            )}

                            <ApprovalFlowSelection
                                isCreate={isCreate}
                                users={allUser}
                                documentData={documentByID}
                                approvalFlow={document}
                                setUserApprovalList={this.setUserApprovalList}
                                disabled={!canEdit || (!isCreate && canEditDocument)}
                            />

                            {/* <Form.Group grouped>
                                <label>{t('core.conditionsForRecipients')}</label>
                                <Form.Radio
                                    label={t('core.allAprove')}
                                    name="conditionRadio"
                                    checked={conditionRadio === true}
                                    value={true}
                                    onChange={this.onChange}
                                    disabled={!canEdit}
                                />
                                <Form.Radio
                                    label={t('core.oneApprove')}
                                    name="conditionRadio"
                                    value={false}
                                    checked={conditionRadio === false}
                                    onChange={this.onChange}
                                    disabled={!canEdit}
                                />
                            </Form.Group> */}
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

memoView.default = {
    users: [],
    onSubmitClick: () => null
}
export default memoView
