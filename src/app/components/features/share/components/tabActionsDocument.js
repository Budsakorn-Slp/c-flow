import React from 'react'
import Stepper from './stepper'
import CommentFlow from './commentFlow'
import { getLanguage } from 'react-switch-lang'

class TabActions extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            activeTab: 1,
            header: [
                {
                    nameEN: 'Document info',
                    nameTH: 'ข้อมูลเอกสาร',
                    tab: 1,
                    isCreateActive: true,
                    isProjectShow: true
                },
                {
                    nameEN: 'Attach files',
                    nameTH: 'แนบเอกสาร',
                    tab: 2,
                    isCreateActive: false,
                    isProjectShow: true
                },
                {
                    nameEN: 'Approve Flow',
                    nameTH: 'ขั้นตอนการอนุมัติ',
                    tab: 3,
                    isCreateActive: false,
                    isProjectShow: false
                },
                {
                    nameEN: 'Activity log',
                    nameTH: 'ประวัติการทำรายการ',
                    tab: 4,
                    isCreateActive: false,
                    isProjectShow: false
                },
                {
                    nameEN: 'Comment',
                    nameTH: 'ข้อความสนทนา',
                    tab: 5,
                    isCreateActive: false,
                    isProjectShow: false
                }
            ]
        }
    }
    onSendComment = (messageInput) => {
        this.props.onSendComment(messageInput)
    }
    onAddToComment = (id) => {
        this.props.onAddToComment(id)
    }
    addViewer = (userID) => {
        this.props.addViewer(this.state.docId, userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(this.state.docId, userID)
    }
    render() {
        const { datas, documentInfo, attachFile, isCreate, isProject } = this.props
        const { activeTab, header } = this.state
        let isEnglish = getLanguage() === 'en' ? true : false
        let isProjectF = isProject ? isProject : false
        return (
            <React.Fragment>
                <div className="w-full lg:w-[80%] mx-auto">
                    <div className="flex items-center ">
                        {header.length > 0 &&
                            header.map((h, i) => {
                                return (
                                    <div className={`mb-4 border-b border-gray-200 ${isProjectF && h.isProjectShow !== isProjectF ? 'hidden' : ''}`} key={i}>
                                        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
                                            <li onClick={() => this.setState({ activeTab: h.tab })}>
                                                <div
                                                    className={`${
                                                        activeTab === h.tab ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                                    } inline-block p-4  rounded-t-sm text-gray-500 text-md lg:text-2xl font-semibold cursor-pointer hover:text-slate-700  hover:bg-slate-100`}
                                                >
                                                    {isEnglish ? h.nameEN : h.nameTH}
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                )
                            })}
                    </div>
                    {/* {documentInfo} */}
                    <div className="container-tab-select">
                        {!!activeTab && activeTab === 1 && documentInfo ? documentInfo : <React.Fragment></React.Fragment>}
                        {!isCreate && !!activeTab && activeTab === 2 && attachFile ? attachFile : <React.Fragment></React.Fragment>}
                        {!isCreate && !!activeTab && activeTab === 3 && (
                            <div className="mx-auto ">
                                <Stepper stepFlow={datas ? datas.approveFlow : []} type="approval" />
                            </div>
                        )}
                        {!isCreate && !!activeTab && activeTab === 4 && (
                            <div className="mx-auto ">
                                <Stepper stepFlow={datas ? datas.actionLog : []} type="actionLog" />
                            </div>
                        )}
                        {!isCreate && !!activeTab && activeTab === 5 && (
                            <div className="mx-auto ">
                                <CommentFlow
                                    onAddToComment={this.onAddToComment}
                                    onSendComment={this.onSendComment}
                                    massage={datas ? datas.message : []}
                                    type="massage"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

TabActions.defaultProps = {
    documentInfo: null,
    attachFile: null
}
export default TabActions
