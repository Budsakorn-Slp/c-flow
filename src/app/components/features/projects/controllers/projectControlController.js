import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import {
    documentApproval,
    documentById,
    projectList,
    createProject,
    updateDocument,
    submitDocument,
    cancelDocument,
    approveDocument,
    questionDocument,
    rejectDocument,
    uploadFilesDocument,
    deleteFileDocument
} from '../../../../redux/actions/document'
import { callProjectMemberRole, callProjectStrategicObj } from '../../../../redux/actions/masterData/projectsAPI'
import { getUsers } from '../../../../redux/selectors/users'
import { loadUsers } from '../../../../redux/actions/users'
import { getDocuments, getDocumentById, getProjectOption } from '../../../../redux/selectors/document'
import 'react-toastify/dist/ReactToastify.css'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import { checkArrayAlready, checkEqualRequestState } from '../../../../constant'
import UploadSingleFile from '../../share/uploadSingleFile'
import TabActions from '../../share/components/tabActionsDocument'
import HeaderDocument from '../../documents/views/headerDocument'
import ButtonActionDocument from '../../documents/views/buttonActionDocument'
import ProjectsForm from '../views/projectsForm'
import { getProjectMemberRole, getProjectStrategic } from '../../../../redux/selectors/masterData/projects'
import { getLanguage } from 'react-switch-lang'
import InputMessageModal from '../../share/modal/inputMessageModal'
import { mdiCheck, mdiClose } from '@mdi/js'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
class projectControlController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            docId: '',
            modalMessage: false,
            file: {},
            dataReceive: {},
            isCreate: true,
            titleCode: 'proj',
            headerDialog: '',
            message: '',
            setIdDocument: '',
            isReject: false,
            isCallSuccessApi: false
        }
    }
    componentDidMount() {
        let id = this.props.match.params.id
        if (this.props.match.params.id) {
            this.setState({ docId: id, isCreate: false }, () => {
                this.props.documentById('proj', id)
            })
        }
        this.props.projectList()
        this.props.callProjectStrategicObj()
        this.props.callProjectMemberRole()
        this.props.loadUsers()
        this.props.documentApproval('proj')
    }
    onReceiveDataButton = (data) => {
        this.setState({ dataReceive: data })
    }
    onClickSubmit = () => {
        let data = this.state.dataReceive
        let arrayApproval = []
        if (checkArrayAlready(data.setDataApprovalFlow)) {
            data.setDataApprovalFlow.map((val, i) => {
                let body = {
                    userId: val.userId ? val.userId : val.id,
                    level: i + 1,
                    isRequireApprove: true
                }
                arrayApproval.push(body)
            })
        }
        // let body = { ...data, approvalFlow: arrayApproval }

        let body = {
            projectName: data.projectName,
            projectBudgetValue: data.projectBudgetValue,
            projectRevision: !data.isNewProject ? data.projectRevision : '0',
            documentNo: !data.isNewProject ? data.documentNo : null,
            projectRevisionDescription: data.projectRevisionDescription,
            strategicObjId: data.strategicObjId,
            projectStartDate: data.projectStartDate,
            projectEndDate: data.projectEndDate,
            projectTotalDay: data.projectTotalDay,
            members: data.members,
            projectDescription: data.projectDescription,
            projectObjective: data.projectObjective,
            projectKeyResult: data.projectKeyResult,
            projectScope: data.projectScope,
            projectRisks: data.projectRisks,
            projectDeliverable: data.projectDeliverable,
            projectBudget: data.projectBudget,
            projectStakeholder: data.projectStakeholder,
            isNewProject: data.isNewProject,
            refProjectId: !data.isNewProject ? data.refProjectId : null,
            approvalFlow: arrayApproval
        }
        if (this.state.isCreate) {
            this.onCallCreateProject(body)
        } else {
            body.id = this.state.docId
            this.callUpdateDocument(body)
        }
    }
    onSetFile = (data) => {
        this.setState({ file: data })
    }
    onUploadFile = () => {
        const { file } = this.state
        const body = {
            columnName: 'proj',
            base64: file.base64
        }
        this.props.uploadFilesDocument(this.state.docId, body, this.onSuccessCall)
    }
    deleteFileDocument = (id) => {
        const fileId = id
        this.props.deleteFileDocument(this.state.docId, fileId)
    }
    onClickBackPage = () => {
        this.props.history.replace('/projects')
    }
    convertDropdown = (isEng, array) => {
        array.map((val) => {
            val.key = val.id
            val.text = isEng ? val.nameEn : val.nameTh
            val.value = val.id
            return val
        })
        return array
    }
    onCallCreateProject = (data) => {
        this.props.createProject(data, this.onSuccessCall)
    }
    callUpdateDocument = (body) => {
        this.props.updateDocument(body, this.onSuccessCall)
    }
    onClickSubmitDocument = () => {
        this.props.submitDocument(this.state.docId, this.onSuccessCall)
    }
    onClickCancelDocument = () => {
        this.props.cancelDocument(this.state.docId, this.onSuccessCall)
    }
    onClickApproveDocument = () => {
        this.props.approveDocument(this.state.docId, this.onSuccessCall)
    }
    onClickQuestionDocument = () => {
        this.onClickActionDocument()
    }
    onClickRejectDocument = () => {
        this.onClickActionDocument()
    }
    onClickActionDocument = () => {
        const { docId, message, isReject } = this.state
        if (isReject) {
            this.props.rejectDocument(message, docId, this.onSuccessCall)
        } else {
            this.props.questionDocument(message, docId, this.onSuccessCall)
        }
    }

    onClickCloseDialogMessage = () => {
        this.setState({ modalMessage: false })
    }
    onClickOpenDialogMessage = (type, id) => {
        this.setState({ modalMessage: true, headerDialog: type, isReject: type === 'Reject', setIdDocument: id, message: '' })
    }
    onChangeMessage = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    deleteFileDocument = (fileId) => {
        this.props.deleteFileDocument(this.state.docId, fileId, this.onSuccessCall)
    }
    onSuccessCall = (callBack) => {
        const { data, result } = callBack
        if (data && result) {
            if (this.state.isCreate) {
                this.props.history.replace('/projects')
            } else {
                this.props.documentById('proj', this.state.docId)
            }
        }
    }
    render() {
        const { t, documentByID, allUser, projectMemberRole, documents, projectStrategic, projectOption } = this.props
        const { titleCode, isCreate, dataReceive, message, modalMessage, headerDialog } = this.state
        let engLang = getLanguage() === 'en'
        if (checkEqualRequestState(allUser) || (!isCreate ? checkEqualRequestState(documentByID) : false)) {
            return (
                <React.Fragment>
                    <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
                </React.Fragment>
            )
        } else {
            let updateProjectMemberRole =
                checkEqualRequestState(projectMemberRole) || !checkArrayAlready(projectMemberRole)
                    ? []
                    : this.convertDropdown(engLang, projectMemberRole)
            let updateProjectStrategic =
                checkEqualRequestState(projectStrategic) || !checkArrayAlready(projectStrategic)
                    ? []
                    : this.convertDropdown(engLang, projectStrategic)
            let updateProjects =
                checkEqualRequestState(projectOption) || !checkArrayAlready(projectOption)
                    ? []
                    : projectOption.map((val) => {
                          val.key = val.id
                          val.value = val.id
                          val.text = val.projectName
                          return val
                      })
            let updateDocumentApproval = checkEqualRequestState(documents) ? [] : documents
            console.log('titleCode', titleCode)
            return (
                <React.Fragment>
                    <div>
                        <HeaderDocument documentByID={documentByID} isCreate={isCreate} titleCode={titleCode} />
                        <TabActions
                            isCreate={isCreate}
                            isProject={true}
                            attachFile={
                                <React.Fragment>
                                    <UploadSingleFile
                                        setData={this.onSetFile}
                                        dataTable={documentByID ? documentByID.files : []}
                                        onUploadFile={this.onUploadFile}
                                        deleteFileDocument={this.deleteFileDocument}
                                    />
                                </React.Fragment>
                            }
                            documentInfo={
                                <React.Fragment>
                                    <ProjectsForm
                                        allUser={allUser}
                                        projectMemberRole={updateProjectMemberRole}
                                        updateProjectStrategic={updateProjectStrategic}
                                        updateProjectsList={updateProjects}
                                        isCreate={isCreate}
                                        documentByID={documentByID}
                                        document={updateDocumentApproval.length > 0 ? updateDocumentApproval[0] : []}
                                        onReceiveDataButton={this.onReceiveDataButton}
                                    />
                                </React.Fragment>
                            }
                        />
                        <ButtonActionDocument
                            documentByID={!isCreate && documentByID ? documentByID : {}}
                            isCreate={isCreate}
                            disabledOptions={[dataReceive.projectName, dataReceive.projectBudgetValue]}
                            otherOptions={{ datas: dataReceive.setDataApprovalFlow, members: dataReceive.members }}
                            documentName="project"
                            onClickSubmit={this.onClickSubmit}
                            onClickSubmitDocument={this.onClickSubmitDocument}
                            onClickApproveDocument={this.onClickApproveDocument}
                            onClickCancelDocument={this.onClickCancelDocument}
                            onClickOpenDialogMessage={this.onClickOpenDialogMessage}
                            onClickBackPage={this.onClickBackPage}
                        />
                    </div>
                    <InputMessageModal
                        message={message}
                        onChangeMessage={this.onChangeMessage}
                        open={modalMessage}
                        headerText={headerDialog}
                        actions={
                            <div className="flex justify-center">
                                <Button className="btnBlue baseBtn" onClick={this.onClickActionDocument}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiCheck} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn"> {t('common.submit')}</div>
                                </Button>
                                <Button className="btnRed baseBtn" onClick={this.onClickCloseDialogMessage}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiClose} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn"> {t('common.close')}</div>
                                </Button>
                            </div>
                        }
                    />
                </React.Fragment>
            )
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            allUser: getUsers(state),
            documents: getDocuments(state),
            documentByID: getDocumentById(state),
            isLoading: getLoading(state),
            projectOption: getProjectOption(state),
            projectMemberRole: getProjectMemberRole(state),
            projectStrategic: getProjectStrategic(state)
        }),
        (dispatch) => ({
            documentApproval(code, actions) {
                dispatch(documentApproval(code, actions))
            },
            loadUsers() {
                dispatch(loadUsers())
            },
            projectList() {
                dispatch(projectList())
            },
            documentById(code, id, action) {
                dispatch(documentById(code, id, action))
            },
            callProjectMemberRole(action) {
                dispatch(callProjectMemberRole(action))
            },
            callProjectStrategicObj(action) {
                dispatch(callProjectStrategicObj(action))
            },
            createProject(body, action) {
                dispatch(createProject(body, action))
            },
            updateDocument(body, action) {
                dispatch(updateDocument(body, action))
            },
            submitDocument(id, action) {
                dispatch(submitDocument(id, action))
            },
            cancelDocument(id, action) {
                dispatch(cancelDocument(id, action))
            },
            approveDocument(id, action) {
                dispatch(approveDocument(id, action))
            },
            questionDocument(message, id, action) {
                dispatch(questionDocument(message, id, action))
            },
            rejectDocument(message, id, action) {
                dispatch(rejectDocument(message, id, action))
            },
            uploadFilesDocument(id, body, action) {
                dispatch(uploadFilesDocument(id, body, action))
            },
            deleteFileDocument(docId, fileId, action) {
                dispatch(deleteFileDocument(docId, fileId, action))
            }
        })
    ),
    lifecycle({})
)(projectControlController)
