import React from 'react'
import dayjs from 'dayjs'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import Icon from '@mdi/react'
import { mdiClipboardTextClockOutline } from '@mdi/js'
class AnnounceCard extends React.Component {
    constructor(props) {
        super(props)

        this.state = {}
    }
    getImage = (typeId) => {
        let image = `${CORE_API_ENDPOINT}/image/teamAnnounceType/${typeId}`
        return image
    }
    onClickAnnouncement = (id) => {
        this.props.onClickAnnouncement(id)
    }
    render() {
        const { data, isEnglish } = this.props
        let detail = data ? data : {}
        return (
            <React.Fragment>
                <div className="announceText mr-4">
                    <div className=" bg-white border  bg-opacity-50 w-96 border-gray-200 rounded-lg shadow p-6 h-full flex flex-col justify-between">
                        <div className="w-full">
                            <div className="flex item-center justify-center">
                                <img className="rounded-full w-24 h-24" src={this.getImage(detail.announceTypeId)} alt="" />
                            </div>
                            <div className="p-5 flex flex-col justify-center items-center">
                                <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 truncate max-w-full">
                                    {detail ? (isEnglish ? detail.titleEn : detail.titleTh) : '-'}
                                </h3>
                                <p className="mb-2 text-xl font-normal text-gray-700 truncate max-w-full">
                                    {detail && detail.team ? (isEnglish ? detail.team.nameEn : detail.team.nameTh) : '-'}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div
                                className="text-blue-500 hover:underline hover:cursor-pointer mb-2"
                                onClick={detail ? () => this.onClickAnnouncement(detail.id) : ''}
                            >
                                See more
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center">
                                    <Icon path={mdiClipboardTextClockOutline} size={1.2} className="mr-2" />
                                    {detail ? dayjs(detail.updateDateTime).format('DD/MM/YYYY, HH:mm') : '-'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

AnnounceCard.default = {}
export default AnnounceCard
