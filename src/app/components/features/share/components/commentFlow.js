import React from 'react'
import { Input, Popup } from 'semantic-ui-react'
import dayjs from 'dayjs'
import { getAllCookies } from '../../../../../lib'
import Icon from '@mdi/react'
import { translate } from 'react-switch-lang'
import { mdiSend, mdiBookmarkPlusOutline, mdiBookmarkCheckOutline } from '@mdi/js'
class CommentFlow extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            updateChat: false,
            messageInput: ''
        }
        this.messagesEndRef = React.createRef()
    }
    setColorMainProgress = (value) => {
        if (value.isAccept) {
            return 'bg-green-200'
        } else if (value.isReject) {
            return 'bg-red-200'
        } else {
            return 'bg-gray-200'
        }
    }
    setColorDot = (isSuccess) => {
        if (isSuccess) {
            return 'bg-green-300 text-green-600'
        } else {
            return 'bg-gray-300 text-gray-600'
        }
    }
    scrollDiv = () => {
        this.setState({ messageInput: '', updateChat: false })
        this.setState({ updateChat: false })
        window.scrollTo({ bottom: 0, behavior: 'smooth' })
        let objDiv = document.getElementById('containerComment')
        objDiv.scrollTop = objDiv.scrollHeight
    }
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            this.onClickSendMessage()
        }
    }
    onClickSendMessage = () => {
        const { messageInput } = this.state
        this.setState({ updateChat: true })
        this.props.onSendComment(messageInput)
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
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
        const { updateChat, messageInput } = this.state
        const { t, massage } = this.props
        let cookie = getAllCookies()
        let userID = cookie.user_id
        if (updateChat && massage) this.scrollDiv()
        return (
            <React.Fragment>
                <div className="flex flex-col items-center justify-center w-full container-tab-select bg-gray-100 text-gray-800 lg:p-10">
                    <div className="flex flex-col flex-grow w-full bg-white shadow-xl rounded-lg overflow-hidden">
                        <div className="flex flex-col flex-grow h-0 p-4 overflow-auto w-full" id="containerComment">
                            {/* m.createByUserId && userID === m.createByUserId */}
                            {massage.length > 0 &&
                                massage.map((m, i) => {
                                    return (
                                        <div className="flex w-full mt-2 space-x-3 " key={i}>
                                            {m.createByUserId != null && userID === m.createByUserId ? (
                                                <div className={` flex w-full mt-2 space-x-3  ml-auto justify-end mb-4`}>
                                                    {m.isAddToComment ? (
                                                        <Popup
                                                            trigger={
                                                                <Icon
                                                                    path={mdiBookmarkCheckOutline}
                                                                    size={1.5}
                                                                    className="hover:cursor-pointer text-green-500"
                                                                    onClick={() => this.onAddToComment(m.id)}
                                                                />
                                                            }
                                                            content={`${t('comment.deleteToComment')}`}
                                                            basic
                                                        />
                                                    ) : (
                                                        <Popup
                                                            trigger={
                                                                <Icon
                                                                    path={mdiBookmarkPlusOutline}
                                                                    size={1.5}
                                                                    className="hover:cursor-pointer"
                                                                    onClick={() => this.onAddToComment(m.id)}
                                                                />
                                                            }
                                                            content={`${t('comment.addToComment')}`}
                                                            basic
                                                        />
                                                    )}

                                                    <div>
                                                        <div className="bg-blue-600 text-white p-3 rounded-l-lg rounded-br-lg mb-2">
                                                            <p className="text-xl text-white">{m.message}</p>
                                                        </div>
                                                        <span className="text-lg text-gray-500 leading-none ">
                                                            {m.createDateTime ? dayjs(m.createDateTime).format('DD/MM/YYYY    HH:mm') : ''}
                                                        </span>
                                                    </div>
                                                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-gray-300"></div>
                                                </div>
                                            ) : (
                                                <div className="flex w-full mt-2 space-x-3  ml-auto mb-4">
                                                    <div className={`bg-gray-300  flex-shrink-0 h-14 w-14 rounded-full `}></div>
                                                    <div>
                                                        <p className="text-lg">{m.createBy ? m.createBy.fullNameEN : ''}</p>
                                                        <div>
                                                            <div className="bg-gray-300 p-3 rounded-r-lg rounded-bl-lg mb-2">
                                                                <p className="text-xl">{m.message}</p>
                                                            </div>
                                                            <span className="text-lg text-gray-500 leading-none">
                                                                {m.createDateTime ? dayjs(m.createDateTime).format('DD/MM/YYYY  HH:mm') : ''}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    {m.isAddToComment ? (
                                                        <Popup
                                                            trigger={
                                                                <Icon
                                                                    path={mdiBookmarkCheckOutline}
                                                                    size={1.5}
                                                                    className="hover:cursor-pointer text-green-500"
                                                                    onClick={() => this.onAddToComment(m.id)}
                                                                />
                                                            }
                                                            content={`${t('comment.deleteToComment')}`}
                                                            basic
                                                        />
                                                    ) : (
                                                        <Popup
                                                            trigger={
                                                                <Icon
                                                                    path={mdiBookmarkPlusOutline}
                                                                    size={1.5}
                                                                    className="hover:cursor-pointer"
                                                                    onClick={() => this.onAddToComment(m.id)}
                                                                />
                                                            }
                                                            content={`${t('comment.addToComment')}`}
                                                            basic
                                                        />
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                        </div>

                        <div className="bg-gray-300 p-4 flex justify-end w-full items-center" ref={this.messagesEndRef}>
                            <Input
                                name="messageInput"
                                value={messageInput}
                                onChange={this.onChange}
                                onKeyPress={this.handleKeyPress}
                                className="flex items-center !w-full rounded px-3 text-xl outline-none"
                                placeholder="Type your message…"
                            />
                            <div className="wrapperIconBtnChat hover:cursor-pointer" onClick={this.onClickSendMessage}>
                                <Icon path={mdiSend} size={1.2} />
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

CommentFlow.default = {}
export default translate(CommentFlow)
