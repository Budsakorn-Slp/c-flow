/* eslint-disable default-case */
import React from 'react'
import { Grid } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import FileBase64 from 'react-file-base64'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Icon from '@mdi/react'
import { mdiFolderUpload, mdiTrashCanOutline, mdiEyeOutline } from '@mdi/js'
import Button from '@material-ui/core/Button'
// import FileDownload from './FileDownload'

class UploadFileFormSingle extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            tempFile: {},
            // dataFiles: [],
            file: props.updateData ? props.updateData : {},
            base64FilePreview: ''
        }
    }
    getExtension = (filename) => {
        var parts = filename.split('.')
        return parts[parts.length - 1]
    }
    isCorrectFile = (files) => {
        var ext = this.getExtension(files.name)
        switch (ext.toLowerCase()) {
            case 'jpg':
            case 'pdf':
            case 'png':
                return true
        }
        return false
    }
    getFiles(typeFile, files) {
        const { t } = this.props
        try {
            let correct = this.isCorrectFile(files)
            if (correct) {
                this.setState({ tempFile: files })
                this.setUploadFiles()
                this.onUploadFile()
            } else {
                toast.error(t('common.fileError'), {
                    position: 'top-right',
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined
                })
                this.setState({ tempFile: {} })
            }
        } catch (error) {
            console.log(error)
        }
    }
    onUploadFile = () => {
        this.props.onUploadFile()
    }
    setUploadFiles(typeFile, files) {
        const { tempFile } = this.state
        const { t, indexItem } = this.props
        let temp = tempFile
        if (indexItem || indexItem === 0) {
            temp.indexItem = indexItem
        }
        if (!this.validate()) {
            console.log('temp', temp)
            this.props.setData(temp)
            this.setState({ tempFile: {} })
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
    deleteFileDocument = (id) => {
        this.props.deleteFileDocument(id)
    }
    previewDocument = (data) => {
        // const dataURL = `data:application/pdf;base64,${base64}`
        // window.open(dataURL, '_blank')
        sessionStorage.setItem('previewInfo', JSON.stringify(data))
        window.open('/previewFile', '_blank')
    }
    render() {
        const { t, name, dataTable, isShowFileType, noShowButton } = this.props
        return (
            <React.Fragment>
                <Grid.Row className="!border !p-4 rounded-md w-full uploadSingleFile">
                    <Grid.Column width={10}>
                        <p>{name}</p>
                        <FileBase64 multiple={false} onDone={this.getFiles.bind(this, name)} />
                        {/* onDone={this.getFiles.bind(this, typeOfFiles)} /> */}
                    </Grid.Column>

                    <Grid.Column width={5} verticalAlign={'bottom'}>
                        {/* <Button className="btnUploadFile" onClick={this.setUploadFiles.bind(this, name)}>Upload</Button> */}
                        {/* <Button onClick={this.setUploadFiles.bind(this, typeOfFiles)}>Upload</Button> */}
                    </Grid.Column>
                    {/* {!noShowButton && (
                        <div className="!flex items-center !mb-0 mt-4">
                            <Button className="add baseBtn !bg-slate-600 !ml-0" onClick={this.onUploadFile}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiFolderUpload} size={1.2} className="!text-slate-600" />
                                </div>
                                <div className="wrapperContentBtn textBtn"> {t('common.upload')}</div>
                            </Button>
                        </div>
                    )} */}
                    <div className={`${dataTable && dataTable.length > 0 ? 'itemUpload max-h-[200px] overflow-auto' : ''}`}>
                        {dataTable &&
                            dataTable.map((r, i) => {
                                const fileNameOriginal = r && r.fileNameOriginal ? r.fileNameOriginal : ''
                                const name = r && r.name ? r.name : r.fileName
                                const type = r && r.type ? r.type : r.fileType
                                const size = r && r.size ? r.size : r.fileSize

                                return (
                                    <React.Fragment>
                                        <div className="tableDownload">
                                            <div className="th fileName">{fileNameOriginal ? fileNameOriginal : 'Untitled'}</div>
                                            {isShowFileType && <div className="th fileType">{type ? type : ''}</div>}

                                            <div className="th fileSize">{size ? size : ''}</div>
                                            <div className="th action flex justify-end">
                                                <Icon
                                                    className="!text-blue-500 cursor-pointer"
                                                    path={mdiEyeOutline}
                                                    size={1.5}
                                                    onClick={() => this.previewDocument(r)}
                                                />
                                                <Icon
                                                    className="!text-red-500 cursor-pointer"
                                                    path={mdiTrashCanOutline}
                                                    size={1.5}
                                                    onClick={() => this.deleteFileDocument(r.id)}
                                                />
                                            </div>
                                        </div>
                                    </React.Fragment>
                                )
                            })}
                    </div>
                </Grid.Row>
            </React.Fragment>
        )
    }
}
UploadFileFormSingle.defaultProps = {
    noShowButton: false
}
export default translate(UploadFileFormSingle)
