import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { CORE_API_ENDPOINT } from '../../../../../lib'
import { generateCodeDocument, generateStatusDocument } from '../../../../constant'
import dayjs from 'dayjs'
import CustomTable from '../../share/customTable'
class DocumentsView extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false
        }
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true })
    }
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false })
    }
    submitUpdate = (data) => {
        this.props.submitUpdate(data)
    }
    uploadProfile = (file) => {
        this.props.uploadProfile(file)
    }
    submitUpdateSocial = (body) => {
        this.props.submitUpdateSocial(body)
    }
    getImageTeam = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${id}`
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg'
    }
    callImageSocial = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/social/${id}`
        return imageUrl
    }
    redirectSocial = (e) => {
        let url =
            e.social.refUrl.includes('https://') || e.social.refUrl.includes('http://')
                ? e.social.refUrl + '/' + e.textId
                : 'http://' + e.social.refUrl + '/' + e.textId
        window.open(url, '_blank')
    }
    statusColor = (status) => {
        switch (status) {
            case 'ASK-QUESTION':
                return 'bg-purple-400 '
            case 'DRAFT':
                return 'bg-gray-400 '
            case 'IN-PROCESS':
                return 'bg-blue-400 '
            case 'APPROVE':
                return 'bg-green-600 '
            case 'DONE':
                return 'bg-green-600 '
            case 'REJECT':
                return 'bg-red-600 '
            case 'CANCEL':
                return 'bg-orange-600 '
            case 'SUBMIT':
                return 'bg-blue-500 '
            case 'WAITING':
                return 'bg-cyan-500 '
            default:
                break
        }
    }
    openModalManageMenu = () => {
        this.props.openModalManageMenu()
    }
    goToDetail = (data) => {
        this.props.goToDetail(data.documentCode, data.id)
    }
    render() {
        const { t, documentList } = this.props
        let dataList = [...documentList]

        const columns = [
            {
                name: t('documentList.code'),
                selector: 'code',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }} onClick={() => this.goToDetail(row)}>
                        {row.documentCode ? generateCodeDocument(row.documentCode) : '-'}
                    </div>
                ),
                width: '20vw'
            },
            {
                name: t('documentList.documentNo'),
                selector: 'documentNo',
                cell: (row) => (
                    <div onClick={() => this.goToDetail(row)} style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {row.documentNo ? row.documentNo : '-'}
                    </div>
                ),
                width: '20vw'
            },
            {
                name: t('documentList.createDate'),
                selector: 'createDate',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }} onClick={() => this.goToDetail(row)}>
                        {' '}
                        {row.document ? dayjs(row.document.createDateTime).format('DD/MM/YYYY, HH:mm') : '-'}
                    </div>
                ),
                center: true
            },
            {
                name: t('documentList.updateDate'),
                selector: 'updateDate',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }} onClick={() => this.goToDetail(row)}>
                        {' '}
                        {row.document ? dayjs(row.document.updateDateTime).format('DD/MM/YYYY, HH:mm') : '-'}
                    </div>
                ),
                center: true
            },
            {
                name: t('documentList.status'),
                selector: 'status',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }} onClick={() => this.goToDetail(row)}>
                        <div className={`min-w-fit px-2 text-center font-semibold flex justify-center mx-auto`}>
                            <div className={`text-white px-2 py-1 rounded-lg w-[60px] min-w-fit ${this.statusColor(row.documentStatus)}`}>
                                {generateStatusDocument(row.documentStatus)}
                            </div>
                        </div>
                    </div>
                ),
                center: true,
                width: '20vw'
            }
        ]
        return (
            <Fragment>
                <div className="w-full ">
                    <CustomTable columns={columns} datas={dataList} onRowClicked={this.goToDetail} />
                    {/* <Table unstackable className="!shadow-md !border-2  !border-solid !border-gray-200">
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell>{t('documentList.code')}</Table.HeaderCell>
                                <Table.HeaderCell>{t('documentList.documentNo')}</Table.HeaderCell>
                                <Table.HeaderCell textAlign="center">{t('documentList.createDate')}</Table.HeaderCell>
                                <Table.HeaderCell textAlign="center">{t('documentList.updateDate')}</Table.HeaderCell>
                                <Table.HeaderCell textAlign="center">{t('documentList.status')}</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>

                        <Table.Body>
                            {dataList && dataList.length > 0 ? (
                                dataList.map((doc, i) => {
                                    return (
                                        <Table.Row
                                            key={i}
                                            onClick={() => this.goToDetail(doc.documentCode, doc.id)}
                                            className="!cursor-pointer hover:!bg-gray-200 transition-all"
                                        >
                                            <Table.Cell className="truncate">{generateCodeDocument(doc.documentCode)}</Table.Cell>
                                            <Table.Cell className="truncate">{doc.documentNo}</Table.Cell>
                                            <Table.Cell className="truncate" textAlign="center">
                                                {doc.document ? dayjs(doc.document.createDateTime).format('DD/MM/YYYY, HH:mm') : '-'}
                                            </Table.Cell>
                                            <Table.Cell className="truncate" textAlign="center">
                                                {doc.document ? dayjs(doc.document.updateDateTime).format('DD/MM/YYYY, HH:mm') : '-'}
                                            </Table.Cell>
                                            <Table.Cell>
                                                <div className={`min-w-fit px-2 text-center font-semibold flex justify-center mx-auto`}>
                                                    <div
                                                        className={`text-white px-2 py-1 rounded-lg w-[60px] min-w-fit ${this.statusColor(
                                                            doc.documentStatus
                                                        )}`}
                                                    >
                                                        {generateStatusDocument(doc.documentStatus)}
                                                    </div>
                                                </div>
                                            </Table.Cell>
                                        </Table.Row>
                                    )
                                })
                            ) : (
                                <p className="text-center text-gray-400 py-6">
                                    <p>{t('share.noData')}</p>
                                </p>
                            )}
                        </Table.Body>
                    </Table> */}
                </div>
            </Fragment>
        )
    }
}

export default translate(DocumentsView)
