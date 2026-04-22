import React from 'react'
import { Grid, Table, Icon, Form, Modal, Header } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import FileBase64 from 'react-file-base64'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
// import FileDownload from './FileDownload'

class UploadFileFormByForm extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            tempFile: {},
            // dataFiles: [],
            dataFiles: props.updateData ? props.updateData : [],
            open: false
        }
    }

    getFiles(files) {
        try {
            this.setState({ tempFile: files })
            this.setUploadFiles()
        } catch (error) {
            console.log(error)
        }
    }

    setUploadFiles(files) {
        const { dataFiles, tempFile } = this.state
        const { t } = this.props

        if (!this.validate()) {
            let data = dataFiles
            data.push(tempFile)
            this.setState({ dataFiles: data, tempFile: [] })
            this.props.setData(data)
        } else {
            toast.error(t('common.attachError'), {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined
            })
        }
    }

    validate = () => {
        const { tempFile } = this.state
        return Object.keys(tempFile).length === 0 ? true : false
    }

    onClickDeleteData = (id) => {
        const { dataFiles } = this.state
        // let datas = dataFiles
        //     , index = dataFiles.findIndex(t => t.id === id)
        dataFiles.splice(id, 1)
        // this.setState({data})
    }
    delFile = (indexx) => {
        this.props.delFile(indexx)
    }
    previewFile = (i) => {
        this.props.previewFile(i)
    }
    modalAction = () => {
        this.setState({ open: !this.state.open })
    }

    render() {
        const { t, name, onClickAddFile, dataTable } = this.props
        const { open } = this.state

        return (
            <React.Fragment>
                <h2>{t('all.attachDocuments')}</h2>
                <Form>
                    <Form.Group className="flex items-center">
                        {
                            <Grid.Row>
                                <Grid.Column width={7}>
                                    <p>{name}</p>
                                    <FileBase64 multiple={false} onDone={this.getFiles.bind(this, name)} />
                                    {/* onDone={this.getFiles.bind(this, typeOfFiles)} /> */}
                                </Grid.Column>

                                <Grid.Column width={5} verticalAlign={'bottom'}>
                                    {/* <Button className="btnUploadFile" onClick={this.setUploadFiles.bind(this, name)}>Upload</Button> */}
                                    {/* <Button onClick={this.setUploadFiles.bind(this, typeOfFiles)}>Upload</Button> */}
                                </Grid.Column>
                            </Grid.Row>
                        }

                        {/* <Button className="uploadFile" onClick={onClickAddFile}>
                            {t('all.upload')}
                        </Button> */}
                        <button className="add  self-end ml-2 !my-auto baseBtn" onClick={onClickAddFile}>
                            {t('all.upload')}
                        </button>
                    </Form.Group>
                    {Array.isArray(dataTable) && dataTable.length > 0 && (
                        <Table celled>
                            <Table.Header>
                                <Table.Row>
                                    <Table.HeaderCell>{t('it.name')}</Table.HeaderCell>
                                    <Table.HeaderCell>{t('it.type')}</Table.HeaderCell>
                                    <Table.HeaderCell className="!w-48"></Table.HeaderCell>
                                </Table.Row>
                            </Table.Header>
                            {Array.isArray(dataTable) &&
                                dataTable.length > 0 &&
                                dataTable.map((s, i) => {
                                    return (
                                        <Table.Body key={i}>
                                            <Table.Row>
                                                <Table.Cell className="!truncate">{s.name ? s.name : ''}</Table.Cell>
                                                <Table.Cell>{s.type ? s.type : ''}</Table.Cell>
                                                <Table.Cell className="!w-48 ">
                                                    <div className="!flex !justify-around cursor-pointer">
                                                        <Icon name="eye" onClick={() => this.modalAction()} />
                                                        <Icon name="download" color="blue" />
                                                        <Icon name="trash alternate" color="red" onClick={() => this.delFile(i)} />
                                                    </div>
                                                </Table.Cell>
                                            </Table.Row>
                                            <Modal open={open}>
                                                <Header>{t('it.preview')}</Header>
                                                <Modal.Content>
                                                    {Array.isArray(dataTable) && dataTable.length > 0 ? (
                                                        <img alt={''} src={dataTable[i].base64} />
                                                    ) : (
                                                        ''
                                                    )}
                                                </Modal.Content>
                                            </Modal>
                                        </Table.Body>
                                    )
                                })}
                        </Table>
                    )}

                    {/* <Modal
                        // onClose={() => setOpen(false)}
                        // onOpen={() => setOpen(true)}
                        open={open}
                        size="small"
                    >
                        {Array.isArray(dataFile) && dataFile.length > 0 ? <img alt={''} src={dataFile[0].base64} /> : ''}
                        <Header>preview image</Header>
                        <Modal.Content>

                        </Modal.Content>
                        <Modal.Actions>
                            <Button color="red" size="small" onClick={this.modalAction}>
                                close
                            </Button>
                        </Modal.Actions>
                    </Modal> */}
                    {/* {dataFiles && dataFiles.length !== 0 && (
                    <div className="tableDownload">
                        <div className="th fileName">{t('drawing.fileName')}</div>
                        {isShowFileType && <div className="th fileType">{t('drawing.fileType')}</div>}

                        <div className="th fileSize">{t('drawing.fileSize')}</div>
                        <div className="th action"></div>
                    </div>
                )} */}

                    {/* <div className={'itemUpload'} style={{ height: '200px', overflowY: 'auto' }}>
                    {dataFiles &&
                        dataFiles.map((r, i) => {
                            const name = r && r.name ? r.name : r.fileName;
                            const type = r && r.type ? r.type : r.fileType;
                            const size = r && r.size ? r.size : r.fileSize;

                            return (
                                <React.Fragment>
                                    <div className="tableDownload">
                                        <div className="th fileName">{name ? name : 'Untitled'}</div>
                                        {isShowFileType && <div className="th fileType">{type ? type : ''}</div>}

                                        <div className="th fileSize">{size ? size : ''}</div>
                                        <div className="th action">
                                            <Button
                                                icon="trash alternate outline"
                                                className="btnDeleteFile"
                                                onClick={this.onClickDeleteData.bind(this, i)}
                                            />
                                        </div>
                                    </div>
                                </React.Fragment>
                            );
                        })}
                </div> */}
                </Form>
            </React.Fragment>
        )
    }
}
export default translate(UploadFileFormByForm)
