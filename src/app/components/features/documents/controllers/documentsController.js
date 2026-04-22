import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate, getLanguage, t } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { Transition, Modal, Form, Select } from 'semantic-ui-react'
import { REQUEST_STATE } from '../../../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
import DocumentsView from '../views/documentsView'
import { loadDocuments, loadDocumentsMyApprove, loadDocumentsMyDelegate, loadDocumentsMyViewer } from '../../../../redux/actions/document'
import { getDocumentList, getMyDocumentList, getMyDelegateList, getMyViewerList } from '../../../../redux/selectors/document'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiPlus } from '@mdi/js'
import { getAllMenu } from '../../../../redux/actions/menu'
import { checkArrayAlready, generateCodeDocument, generateStatusDocument } from '../../../../constant'
import { getAllMenuData } from '../../../../redux/selectors/menu'
import IconButtonMenu from '../../share/menu/_iconButtonMenu'
import { getLoading } from '../../../../redux/selectors/selectorCallAPI'
class DocumentsController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            teamID: null,
            modalManageMenu: false,
            activeTab: 1,
            isDefaulData: true,
            dataTableList: [],
            documentCode: [],
            statusCode: [],
            documentType: 'all',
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
            this.props.loadDocuments()
            this.props.loadDocumentsMyApprove()
            this.props.loadDocumentsMyDelegate()
            this.props.loadDocumentsMyViewer()
        } catch (error) {
            console.log('error', error)
        }
    }
    backHomePage = () => {
        this.props.history.replace('/home')
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true })
    }
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false })
    }
    findFirstText = (text) => {
        const firstChar = text.charAt(0)
        return firstChar.toUpperCase()
    }
    onClickMenu = (data) => {
        this.props.history.replace(`${data.redirectUrl}`)
    }
    goToDetail = (code, id) => {
        this.props.history.replace(`/document/${code}/${id}`)
    }
    onSelectTab = (tab) => {
        const { documentList, myDocumentList, projectMyDelegateList, projectMyViewerList } = this.props
        const isEngLang = getLanguage() === 'en'

        const receiveArray = tab === 1 ? documentList : tab === 2 ? myDocumentList : tab === 3 ? projectMyDelegateList : projectMyViewerList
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
        const { documentList, myDocumentList, projectMyDelegateList, projectMyViewerList } = this.props
        const code = this.state.documentType
        const status = this.state.receiveStatus
        const tab = this.state.activeTab
        let listDocument = tab === 1 ? documentList : tab === 2 ? myDocumentList : tab === 3 ? projectMyDelegateList : projectMyViewerList
        let updateDocument = checkArrayAlready(listDocument) ? listDocument.filter((val) => code === 'all' || val.documentCode === code) : []
        updateDocument = checkArrayAlready(updateDocument) ? updateDocument.filter((val) => status === 'all' || val.documentStatus === status) : []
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
        const { documentList, myDocumentList, allManuData, isLoading } = this.props
        const {
            modalManageMenu,
            activeTab,
            isDefaulData,
            dataTableList,
            documentCode,
            statusCode,
            documentType,
            receiveStatus,
            menuDocument
            // listStartDate,
            // listEndDate
        } = this.state
        let isEngLang = getLanguage() === 'en'
        if (documentList === REQUEST_STATE || myDocumentList === REQUEST_STATE || allManuData === REQUEST_STATE || isLoading) {
            return (
                <React.Fragment>
                    <p className="text-center text-3xl font-semibold text-[#737b88]">{t('all.waitLoading')}</p>
                </React.Fragment>
            )
        } else {
            if (isDefaulData) this.setDefaulData()
            return (
                <React.Fragment>
                    <h1 className="mb-4">{t('documentList.document')}</h1>
                    <div className="relative flex flex-col mb-6 lg:justify-between lg:flex-row">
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
                                    <li onClick={() => this.onSelectTab(3)}>
                                        <div
                                            className={`${
                                                activeTab === 3 ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                            } inline-block p-4  rounded-t-sm text-gray-500 text-2xl font-semibold cursor-pointer hover:text-slate-700 hover:bg-slate-100 `}
                                        >
                                            {t('documentList.delegatedocuments')}
                                        </div>
                                    </li>
                                    <li onClick={() => this.onSelectTab(4)}>
                                        <div
                                            className={`${
                                                activeTab === 4 ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                            } inline-block p-4  rounded-t-sm text-gray-500 text-2xl font-semibold cursor-pointer hover:text-slate-700 hover:bg-slate-100 `}
                                        >
                                            {t('documentList.viewerdocuments')}
                                        </div>
                                    </li>
                                    {/* <li onClick={() => this.onSelectTab(3)}>
                                        <div
                                            className={`${
                                                activeTab === 3 ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                            } inline-block p-4  rounded-t-sm text-gray-500 text-2xl font-semibold cursor-pointer hover:text-slate-700 hover:bg-slate-100 `}
                                        >
                                            {t('documentList.viewerdocuments')}
                                        </div>
                                    </li> */}
                                </ul>
                            </div>
                        </div>
                        <div className="right-0 z-10 flex flex-col items-end text-2xl text-gray-500 -top-3 lg:flex-row">
                            <h3 className="hidden mb-3 mr-4 lg:block">
                                {checkArrayAlready(dataTableList) ? dataTableList.length : 0} {t('documentList.document')}
                            </h3>
                            <Form.Field
                                control={Select}
                                name="documentType"
                                options={documentCode}
                                placeholder="Select document code"
                                value={documentType}
                                onChange={this.onChange}
                                className="w-full lg:w-[230px]"
                            />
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
                                <h3 className="relative mr-4 lg:hidden">
                                    {checkArrayAlready(dataTableList) ? dataTableList.length : 0} {t('documentList.document')}
                                </h3>
                                <Button className="btnBlue baseBtn" onClick={this.openModalManageMenu}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiPlus} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn">{t('button.add')}</div>
                                </Button>
                            </div>
                        </div>
                    </div>
                    {/* <div className="flex justify-end mb-2 search-date-document">
                        <div className='pr-2 lg:pr-0 lg:mx-4'>
                            <Form.Field
                                control={Input}
                                label={t('documentList.startDate')}
                                type="date"
                                name="listStartDate"
                                value={listStartDate}
                                onChange={this.onChangeDateRange}
                            />
                        </div>
                        <div className='pl-2 lg:mx-2 lg:pl-0'>
                            <Form.Field
                                control={Input}
                                label={t('documentList.endDate')}
                                type="date"
                                name="listEndDate"
                                value={listEndDate}
                                onChange={this.onChangeDateRange}
                            />
                        </div>
                    </div> */}
                    <DocumentsView goToDetail={this.goToDetail} documentList={dataTableList} isEngLang={isEngLang} />
                    <Transition visible={modalManageMenu} animation="scale" duration={500}>
                        <Modal Modal onClose={this.closeModalManageMenu} open={modalManageMenu} closeOnDimmerClick={false} closeIcon>
                            <h1 className="py-6 text-center"> {t('documentList.document')}</h1>
                            <div className="overflow-y-scroll max-h-[80vh] px-6">
                                {Array.isArray(menuDocument) &&
                                    menuDocument.length > 0 &&
                                    menuDocument.map((menu, i) => {
                                        let menuType = menu && menu.groupCode && menu.groupCode.menuType ? menu.groupCode.menuType : null
                                        let menus = menu && menu.menus ? menu.menus : []
                                        return (
                                            <React.Fragment key={i}>
                                                {i !== 0 && (
                                                    <hr className="my-6 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                                )}
                                                <div className="flex justify-between">
                                                    <h1>{isEngLang ? menuType.nameEn : menuType.nameTh}</h1>
                                                </div>
                                                <div className="flex justify-start w-full py-6 allMenuFlex">
                                                    {Array.isArray(menus) &&
                                                        menus.length > 0 &&
                                                        menus.map((data, idx) => {
                                                            return (
                                                                <div key={idx}>
                                                                    <IconButtonMenu
                                                                        isActtiveEdit={false}
                                                                        index={i}
                                                                        onClickMenu={this.onClickMenu}
                                                                        data={data}
                                                                        onClickIcon={this.addFavMenu}
                                                                        create={true}
                                                                    />
                                                                </div>
                                                            )
                                                        })}
                                                </div>
                                            </React.Fragment>
                                        )
                                    })}
                            </div>
                        </Modal>
                    </Transition>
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
            documentList: getDocumentList(state),
            myDocumentList: getMyDocumentList(state),
            allManuData: getAllMenuData(state),
            isLoading: getLoading(state),
            projectMyDelegateList: getMyDelegateList(state),
            projectMyViewerList: getMyViewerList(state)
        }),
        (dispatch) => ({
            loadDocuments() {
                dispatch(loadDocuments())
            },
            loadDocumentsMyApprove() {
                dispatch(loadDocumentsMyApprove())
            },
            loadDocumentsMyDelegate() {
                dispatch(loadDocumentsMyDelegate())
            },
            loadDocumentsMyViewer() {
                dispatch(loadDocumentsMyViewer())
            },
            getAllMenu() {
                dispatch(getAllMenu())
            }
        })
    ),
    lifecycle({})
)(DocumentsController)
//fix react-dom.development.js:88 Warning: Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state.
