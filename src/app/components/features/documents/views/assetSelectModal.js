import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { Form, Table, Modal, Input } from 'semantic-ui-react'
import { checkArrayAlready } from '../../../../constant'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiClose, mdiMagnify } from '@mdi/js'
class AssetSelectModal extends Component {
    constructor(props) {
        super(props)
        this.state = {
            searchText: ''
        }
    }
    onCloseModal = () => {
        this.props.onCloseModal()
    }
    selectedItem = (data) => {
        this.props.selectAsset(data)
    }
    searchText = (e, { value, name }) => {
        this.setState({ [name]: value })
    }
    searchAsset = () => {
        this.props.onSearchAsset(this.state.searchText)
    }
    render() {
        const { t, open, headerText, datas } = this.props
        const { searchText } = this.state
        return (
            <Fragment>
                <Modal open={open} className="modal-assets">
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            <Form.Group className={`!border !rounded-md !mx-[1px]`}>
                                <div className="flex justify-end p-2 items-center">
                                    <Input placeholder={t('common.search')} name="searchText" value={searchText} onChange={this.searchText} />
                                    <Button className="btnBlue baseBtn" onClick={this.searchAsset}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiMagnify} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn"> {t('common.search')}</div>
                                    </Button>
                                </div>
                                <Table className="table-asset">
                                    <Table.Header>
                                        <Table.Row>
                                            <Table.HeaderCell width={2}>{t('generalAdmin.assetCode')}</Table.HeaderCell>
                                            <Table.HeaderCell width={4}>{t('generalAdmin.assetName')}</Table.HeaderCell>
                                            <Table.HeaderCell width={2} textAlign="center">
                                                {t('generalAdmin.assetPrice')}
                                            </Table.HeaderCell>
                                            <Table.HeaderCell width={2} textAlign="center">
                                                {t('generalAdmin.totalInStock')}
                                            </Table.HeaderCell>
                                            <Table.HeaderCell width={2} textAlign="center">
                                                {t('generalAdmin.totalUsed')}
                                            </Table.HeaderCell>
                                            <Table.HeaderCell width={2}></Table.HeaderCell>
                                        </Table.Row>
                                    </Table.Header>
                                    {checkArrayAlready(datas) ? (
                                        datas.map((s, i) => {
                                            return (
                                                <Table.Body key={i}>
                                                    <Table.Row>
                                                        <Table.Cell width={2}>{s.code ? s.code : ''}</Table.Cell>
                                                        <Table.Cell width={4}>{s.nameTh ? s.nameTh : ''}</Table.Cell>
                                                        <Table.Cell width={2} textAlign="center">
                                                            {s.price ? s.price : ''}
                                                        </Table.Cell>
                                                        <Table.Cell width={2} textAlign="center">
                                                            {s.totalInStock ? s.totalInStock : ''}
                                                        </Table.Cell>
                                                        <Table.Cell width={2} textAlign="center">
                                                            {s.totalUsed ? s.totalUsed : ''}
                                                        </Table.Cell>
                                                        <Table.Cell width={2} textAlign="center">
                                                            <span
                                                                onClick={() => this.selectedItem(s)}
                                                                className="hover:underline cursor-pointer text-blue-500 font-semibold text-2xl"
                                                            >
                                                                {' '}
                                                                {t('generalAdmin.select')}
                                                            </span>
                                                        </Table.Cell>
                                                    </Table.Row>
                                                </Table.Body>
                                            )
                                        })
                                    ) : (
                                        <p className="text-center py-6">{t('share.noData')}</p>
                                    )}
                                </Table>
                            </Form.Group>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>
                        <div className="flex justify-center">
                            {/* <Button className="btnBlue baseBtn" onClick={this.onClickActionDocument}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiCheck} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn"> {t('common.submit')}</div>
                            </Button> */}
                            <Button className="btnRed baseBtn" onClick={this.onCloseModal}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiClose} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn"> {t('common.close')}</div>
                            </Button>
                        </div>
                    </Modal.Actions>
                </Modal>
            </Fragment>
        )
    }
}

export default translate(AssetSelectModal)
