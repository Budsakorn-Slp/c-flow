import React from 'react';
import { Grid, Button, Table, Icon, Form, Modal, Image, Header } from 'semantic-ui-react';
import { t, translate } from 'react-switch-lang';
import FileBase64 from 'react-file-base64';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import FileDownload from './FileDownload'

class UploadFileFormByMark extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            tempFile: {},
            // dataFiles: [],
            dataFiles: props.updateData ? props.updateData : [],
            open: false
        };
    }

    getFiles(typeFile, files) {
        try {
            this.setState({ tempFile: files });
            this.setUploadFiles();
        } catch (error) {
            console.log(error);
        }
    }

    setUploadFiles(typeFile, files) {
        const { dataFiles, tempFile } = this.state;
        const { t } = this.props;

        if (!this.validate()) {
            let data = dataFiles;
            data.push(tempFile);
            this.setState({ dataFiles: data, tempFile: [] });
            this.props.setData(data);
        } else {
            toast.error(t('common.attachError'), {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined
            });
        }
    }

    validate = () => {
        const { tempFile } = this.state;
        return Object.keys(tempFile).length === 0 ? true : false;
    };

    onClickDeleteData = (id, ii) => {
        const { dataFiles } = this.state;
        // let datas = dataFiles
        //     , index = dataFiles.findIndex(t => t.id === id)
        dataFiles.splice(id, 1);
        // this.setState({data})
    };
    delFile = (indexx) => {
        this.props.delFile(indexx);
    };
    previewFile = (i) => {
        this.props.previewFile(i);
    };
    modalAction = () => {
        this.setState({ open: !this.state.open });
    };

    render() {
        const { t, name, isShowFileType, onClickAddFile, dataTable } = this.props;

        return (
            <React.Fragment>
                {/* <h2>{t('all.attachDocuments')}</h2> */}
                <Form>
                    <Form.Group className={'w-[90%] '}>
                        {
                            <Grid.Row>
                                <Grid.Column>
                                    <p>{name}</p>
                                    <FileBase64 multiple={false} onDone={this.getFiles.bind(this, name)} />
                                </Grid.Column>

                                <Grid.Column verticalAlign={'bottom'}></Grid.Column>
                            </Grid.Row>
                        }
                        {/* <Icon className=" mx-[10%]" name="upload" color="blue" onClick={onClickAddFile}></Icon> */}
                        <Button className="uploadFile" onClick={onClickAddFile}>
                            {t('all.upload')}
                        </Button>
                    </Form.Group>
                </Form>
            </React.Fragment>
        );
    }
}
export default translate(UploadFileFormByMark);
