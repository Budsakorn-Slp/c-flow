import React from 'react'
import { Grid } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import FileBase64 from 'react-file-base64'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Icon from '@mdi/react'
import { mdiTrashCanOutline } from '@mdi/js'
// import FileDownload from './FileDownload'

class UploadFileForm extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            tempFile: {},
            dataFiles: props.updateData ? props.updateData : []
        }
    }

    getFiles(typeFile, files) {
        try {
            this.setState({ tempFile: files })
            this.setUploadFiles()
        } catch (error) {
            console.log(error)
        }
    }

    setUploadFiles(typeFile, files) {
        const { dataFiles, tempFile } = this.state
        const { t } = this.props

        if (!this.validate()) {
            let data = dataFiles
            data.push(tempFile)
            this.props.setData(tempFile)
            this.setState({ dataFiles: data, tempFile: {} })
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

    onClickDeleteData = (ii) => {
        this.props.delFile(ii)
    }

    render() {
        const { t, name, isShowFileType, dataTable } = this.props
        return (
            <React.Fragment>
                {
                    <Grid.Row className="!border !p-4 !boer">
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

                {dataTable && dataTable.length !== 0 && (
                    <div className="tableDownload bg-gray-100">
                        <div className="th fileName">{t('fileUpload.fileName')}</div>
                        {isShowFileType && <div className="th fileType">{t('fileUpload.fileType')}</div>}

                        <div className="th fileSize">{t('fileUpload.fileSize')}</div>
                        <div className="th action"></div>
                    </div>
                )}

                <div className={`${dataTable && dataTable.length > 0 ? 'itemUpload max-h-[200px] overflow-auto' : ''}`}>
                    {dataTable &&
                        dataTable.map((r, i) => {
                            const name = r && r.name ? r.name : r.fileName
                            const type = r && r.type ? r.type : r.fileType
                            const size = r && r.size ? r.size : r.fileSize

                            return (
                                <React.Fragment>
                                    <div className="tableDownload">
                                        <div className="th fileName">{name ? name : 'Untitled'}</div>
                                        {isShowFileType && <div className="th fileType">{type ? type : ''}</div>}

                                        <div className="th fileSize">{size ? size : ''}</div>
                                        <div className="th action flex justify-end">
                                            <Icon
                                                className="!text-red-500 cursor-pointer"
                                                path={mdiTrashCanOutline}
                                                size={1.5}
                                                onClick={() => this.onClickDeleteData(i)}
                                            />
                                        </div>
                                    </div>
                                </React.Fragment>
                            )
                        })}
                </div>
            </React.Fragment>
        )
    }
}
export default translate(UploadFileForm)
