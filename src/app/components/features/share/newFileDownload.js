import React from 'react';
import { Button } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';
// import FileBase64 from 'react-file-base64'
// import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import moment from 'moment';

class NewFileDownload extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { t, data, isNewCreate } = this.props;
        return (
            <React.Fragment>
                {/* {
                    data.length !== 0 &&

                    <div className="tableDownload">
                        <div className="th fileName">
                            {t('drawing.fileName')}
                        </div>
                        <div className="th fileType">
                            {t('drawing.fileType')}
                        </div>
                        <div className="th fileSize">
                            {t('drawing.fileSize')}
                        </div>
                        <div className="th createDate">
                            {t('drawing.createDate')}
                        </div>
                        <div className="th action">

                        </div>
                    </div>

                } */}

                <div className={'fileDownload'}>
                    {data && data.length >= 0 ? (
                        data.map((r, i) => {
                            let date = Date();
                            return (
                                <React.Fragment>
                                    <div className="tableDownload">
                                        <div className="th createDate">
                                            {r.createDate
                                                ? r.createDate
                                                    ? moment(r.createDate).format('DD/MM/YYYY HH:mm:ss')
                                                    : '-'
                                                : moment(date).format('DD/MM/YYYY HH:mm:ss')}
                                        </div>
                                        <div className="th fileName">{r.fileName ? (r.fileName ? r.fileName : 'Untitled') : r.name}</div>
                                        {/* <div className="th fileType">
                                        {r.fileType ? r.fileType : "-"}
                                    </div>
                                    <div className="th fileSize">
                                        {r.fileSize ? r.fileSize : "-"}
                                    </div> */}

                                        <div className="th action">
                                            {r.downloadUrl ? (
                                                r.downloadUrl ? (
                                                    <a href={`${r.downloadUrl ? r.downloadUrl : ''}`} target="_blank" rel="noopener noreferrer" download>
                                                        <Button icon="download" className="btnDownloadFile" />
                                                    </a>
                                                ) : (
                                                    <Button className="loading clearBG" />
                                                )
                                            ) : (
                                                ''
                                            )}
                                        </div>
                                    </div>
                                </React.Fragment>
                            );
                        })
                    ) : (
                        <React.Fragment>
                            <div className="tableDownload">{t('drawing.noAttachmentFile')}</div>
                        </React.Fragment>
                    )}
                </div>
            </React.Fragment>
        );
    }
}
export default translate(NewFileDownload);
