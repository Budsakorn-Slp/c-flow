import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate, getLanguage, t } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { Form, Select, Input } from 'semantic-ui-react'
import { REQUEST_STATE } from '../../../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
import ProjectsView from '../views/projectsView'
import { loadProjects, loadProjectsMyApprove } from '../../../../redux/actions/document'
import { getProjectList, getMyApproveProjectList } from '../../../../redux/selectors/document'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiPlus } from '@mdi/js'
import { getAllMenu } from '../../../../redux/actions/menu'
import { checkArrayAlready, generateCodeDocument, generateStatusDocument } from '../../../../constant'
import { getAllMenuData } from '../../../../redux/selectors/menu'
import IconButtonMenu from '../../share/menu/_iconButtonMenu'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
import { loadAllProjects } from '../../../../redux/actions/masterData/projectsAPI'
class DocumentsController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            teamID: null,
            activeTab: 1,
            isDefaulData: true,
            dataTableList: [],
            documentCode: [],
            statusCode: [],
            receiveStatus: 'all',
            menuDocument: [],
            listStartDate: '',
            listEndDate: ''
        }
    }
    componentDidMount() {
        try {
            let id = this.props.match.params.id
            this.props.getAllMenu()
            this.setState({ teamID: id })
            this.props.loadProjects()
            this.props.loadProjectsMyApprove()
            // this.props.loadAllProjects()
        } catch (error) {
            console.log('error', error)
        }
    }
    createProject = () => {
        this.props.history.replace('/project/create')
    }
    backHomePage = () => {
        this.props.history.replace('/home')
    }
    findFirstText = (text) => {
        const firstChar = text.charAt(0)
        return firstChar.toUpperCase()
    }
    onClickMenu = (data) => {
        this.props.history.replace(`${data.redirectUrl}`)
    }
    goToDetail = (code, id) => {
        this.props.history.replace(`/project/${id}`)
    }
    onSelectTab = (tab) => {
        const { projectList, myApproveProjectList } = this.props
        const isEngLang = getLanguage() === 'en'

        const receiveArray = tab === 1 ? projectList : myApproveProjectList
        const receiveCode = receiveArray.map((val) => val.documentCode)
        const receiveStatus = receiveArray.map((val) => val.documentStatus)

        const uniqueArray = [...new Set(receiveCode)]
        const uniqueReceiveStatus = [...new Set(receiveStatus)]

        const newArrayDocumentCode = this.createNewArray(uniqueArray, generateCodeDocument)
        const newArrayStatus = this.createNewArray(uniqueReceiveStatus, generateStatusDocument)

        const language = isEngLang ? 'All Document' : 'เอกสารทั้งหมด'
        const languageStatus = isEngLang ? 'All status' : 'สถานะทั้งหมด'

        const documentCode = [{ code: 'all', key: 'all', value: 'all', name: language, text: language }, ...newArrayDocumentCode]
        const statusCode = [{ code: 'all', key: 'all', value: 'all', name: languageStatus, text: languageStatus }, ...newArrayStatus]

        this.setState({ activeTab: tab, documentCode, statusCode }, () => {
            this.onSetDataList()
        })
    }
    createNewArray = (array, generateFunction) => {
        if (checkArrayAlready(array)) {
            return array.map((val) => ({
                code: val,
                key: val,
                value: val,
                name: generateFunction(val),
                text: generateFunction(val)
            }))
        }
        return []
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onSetDataList()
        })
    }
    onChangeDateRange = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    onSetDataList = () => {
        const { projectList, myApproveProjectList } = this.props
        const status = this.state.receiveStatus
        const tab = this.state.activeTab
        let listDocument = tab === 1 ? projectList : myApproveProjectList
        let updateDocument = checkArrayAlready(listDocument) ? listDocument.filter((val) => status === 'all' || val.documentStatus === status) : []
        this.setState({ dataTableList: updateDocument })
    }
    groupCategoryMenu = (datas) => {
        let newMenuArray = []
        datas.forEach((element) => {
            let teamCode = element.menuType && element.menuType.code ? element.menuType.code : null
            let newMenuFilter = []
            newMenuFilter = newMenuArray.filter((b) => b.groupCode === teamCode)
            if (Array.isArray(newMenuFilter) && newMenuFilter.length === 0) {
                newMenuArray.push({
                    groupCode: teamCode,
                    menuType: element.menuType
                })
            }
        })

        let newMenuByGroup = newMenuArray.map((bz) => {
            let menuFilter = datas.filter((b) => b.menuType.code === bz.groupCode)
            return {
                groupCode: bz,
                menus: menuFilter
            }
        })
        return newMenuByGroup
    }
    setDefaulData = () => {
        let tab = this.state.activeTab
        let allMenu = this.props.allManuData
        const documentMenu = checkArrayAlready(allMenu) ? allMenu.filter((elemant) => elemant.menuType && elemant.menuType.isDocument) : []
        const documentMenuSorting = checkArrayAlready(documentMenu) ? this.groupCategoryMenu(documentMenu) : []

        this.setState({ isDefaulData: false, menuDocument: documentMenuSorting }, () => {
            setTimeout(() => {
                this.onSelectTab(tab)
            }, 1000)
        })
    }
    render() {
        const { projectList, myApproveProjectList, isLoading } = this.props
        const { activeTab, isDefaulData, dataTableList, statusCode, receiveStatus } = this.state
        let isEngLang = getLanguage() === 'en'
        if (projectList === REQUEST_STATE || myApproveProjectList === REQUEST_STATE || isLoading) {
            return (
                <React.Fragment>
                    <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
                </React.Fragment>
            )
        } else {
            if (isDefaulData) this.setDefaulData()
            return (
                <React.Fragment>
                     <h1 className='mb-4'>{t('projects.projectList')}</h1>
                    <div className="relative mb-6 flex lg:justify-between lg:flex-row flex-col">
                        <div className="flex items-center">
                            <div className="mb-4 border-b border-gray-200">
                                <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
                                    <li onClick={() => this.onSelectTab(1)}>
                                        <div
                                            className={`${
                                                activeTab === 1 ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                            } inline-block p-4  rounded-t-sm text-gray-500 text-2xl font-semibold cursor-pointer hover:text-slate-700  hover:bg-slate-100`}
                                        >
                                            {t('documentList.documents')}
                                        </div>
                                    </li>
                                    <li onClick={() => this.onSelectTab(2)}>
                                        <div
                                            className={`${
                                                activeTab === 2 ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                            } inline-block p-4  rounded-t-sm text-gray-500 text-2xl font-semibold cursor-pointer hover:text-slate-700 hover:bg-slate-100 `}
                                        >
                                            {t('documentList.Approvaldocuments')}
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className=" right-0 -top-3 text-2xl text-gray-500 flex items-end z-10 lg:flex-row flex-col">
                            <h3 className="mb-3 mr-4 hidden lg:block">
                                {checkArrayAlready(dataTableList) ? dataTableList.length : 0} {t('documentList.document')}
                            </h3>
                            <Form.Field
                                control={Select}
                                name="receiveStatus"
                                options={statusCode}
                                placeholder="Select status"
                                value={receiveStatus}
                                onChange={this.onChange}
                                className="mt-4 mb-4 lg:mb-0 lg:mt-0 w-full lg:w-[230px]"
                            />
                            <div className="flex items-end">
                                <h3 className="mr-4 relative lg:hidden">
                                    {checkArrayAlready(dataTableList) ? dataTableList.length : 0} {t('documentList.document')}
                                </h3>
                                <Button className="btnBlue baseBtn" onClick={this.createProject}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiPlus} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn">{t('button.createProject')}</div>
                                </Button>
                            </div>
                        </div>
                    </div>
                    <ProjectsView goToDetail={this.goToDetail} documentList={dataTableList} isEngLang={isEngLang} />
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
            projectList: getProjectList(state),
            myApproveProjectList: getMyApproveProjectList(state),
            allManuData: getAllMenuData(state),
            isLoading: getLoading(state)
        }),
        (dispatch) => ({
            loadProjects() {
                dispatch(loadProjects())
            },
            loadProjectsMyApprove() {
                dispatch(loadProjectsMyApprove())
            },
            getAllMenu() {
                dispatch(getAllMenu())
            },
            // loadAllProjects() {
            //     dispatch(loadAllProjects())
            // }
        })
    ),
    lifecycle({})
)(DocumentsController)
//fix react-dom.development.js:88 Warning: Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state.
