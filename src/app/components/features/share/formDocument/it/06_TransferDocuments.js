import React from 'react';
import { translate } from 'react-switch-lang';
import { Form, Select, Input, TextArea, Button } from 'semantic-ui-react';
import UploadFileFormByForm from '../../uploadFileFormByForm';
class TransferDocuments extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            dataUser: '',
            dataAgency: '',
            dataBranch: '',
            dataDetails: '',
            dataItemID: '',
            dataSN: '',
            dataCostProgram: '',
            dataFile: [],
            file: []
        };
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value });
    };
    upLondFile = (event) => {
        const files = event.target.files;
        this.setState({ file: files[0] }); // set the first selected file to the state
    };
    submitFormTransferDocuments = () => {
        const { dataUser, dataAgency, dataBranch, dataDetails, dataItemID, dataSN, dataCostProgram, file } = this.state;

        let body = {
            dataUser: dataUser,
            dataAgency: dataAgency,
            dataBranch: dataBranch,
            dataDetails: dataDetails,
            dataItemID: dataItemID,
            dataSN: dataSN,
            dataCostProgram: dataCostProgram,
            file: file
        };
        console.log('body', body);
    };
    onClickAddFile = () => {
        const { file } = this.state;
        if (Object.keys(file).length > 0) {
            let data23 = this.state.dataFile;
            data23.push(file);
            this.setState({ dataFile: data23 });
        }
    };
    onSetFile = (datas) => {
        this.setState({ file: datas[datas.length - 1] });
    };
    delFile = (indexx) => {
        const { dataFile } = this.state;
        let datas2 = dataFile.filter((s, i) => i !== indexx);
        this.setState({ dataFile: datas2 });
    };
    render() {
        const { dataUser, dataAgency, dataBranch, dataDetails, dataItemID, dataSN, dataCostProgram, file, dataFile } = this.state;
        const dataUsers = [
            { key: 'm', text: 'ฟอมมี้', value: 'ฟอมมี้' },
            { key: 'f', text: 'บลิ่ง', value: 'บลิ่ง' },
            { key: 'o', text: 'ออ ออม', value: 'ออ ออม' }
        ];
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div>
                            <p className="text-4xl text-black">INSERT</p>
                        </div>
                        <br></br>
                        <hr></hr>

                        <Form>
                            <br></br>
                            <div className="w-[50%]">
                                <Form.Field
                                    control={Select}
                                    label="ผู้ขอเบิก"
                                    name="dataUser"
                                    options={dataUsers}
                                    placeholder="ผู้ขอเบิก"
                                    value={dataUser}
                                    onChange={this.onChange}
                                />
                            </div>
                            <br></br>
                            <div className="flex justify-start ">
                                <div className="w-[40%]">
                                    <Form.Field
                                        control={Input}
                                        name="dataAgency"
                                        label="หน่วยงานต้นสังกัด"
                                        placeholder="หน่วยงานต้นสังกัด"
                                        value={dataAgency}
                                        onChange={this.onChange}
                                    />
                                </div>
                                <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                    <Form.Field
                                        control={Input}
                                        label="สาขา"
                                        name="dataBranch"
                                        // label="สาขา"
                                        placeholder="สาขา"
                                        value={dataBranch}
                                        onChange={this.onChange}
                                    />
                                </div>
                            </div>
                            <br></br>
                            <div>
                                <Form.Field
                                    control={TextArea}
                                    label="รายละเอียด "
                                    // label="สาขา"
                                    name="dataDetails"
                                    placeholder="รายละเอียด"
                                    value={dataDetails}
                                    onChange={this.onChange}
                                />
                            </div>
                            <br></br>
                            <div className="flex justify-start ">
                                <div className="lg:w-[20%] w-[40%]">
                                    <Form.Field
                                        control={Input}
                                        label="Item ID "
                                        name="dataItemID"
                                        // label="สาขา"
                                        placeholder="Item ID"
                                        value={dataItemID}
                                        onChange={this.onChange}
                                    />
                                </div>
                                <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                    <Form.Field
                                        control={Input}
                                        name="dataSN"
                                        label="Serial Number"
                                        // label="สาขา"
                                        placeholder="Serial Number"
                                        value={dataSN}
                                        onChange={this.onChange}
                                    />
                                </div>
                            </div>
                            <br></br>
                            <div className="lg:w-[20%] w-[40%]">
                                <Form.Field
                                    control={Input}
                                    name="dataCostProgram"
                                    label="รายการโปรแกรมที่คิดต้นทุน"
                                    // label="สาขา"
                                    placeholder="รายการโปรแกรมที่คิดต้นทุน"
                                    value={dataCostProgram}
                                    onChange={this.onChange}
                                />
                            </div>
                            <br></br>
                            <div>
                                <div>
                                    <UploadFileFormByForm
                                        setData={this.onSetFile}
                                        onClickAddFile={this.onClickAddFile}
                                        dataTable={dataFile}
                                        delFile={this.delFile}
                                    />
                                </div>
                            </div>
                            <br></br>
                            <hr></hr>
                            <br></br>
                            Work flow status
                            <br></br>
                            <br></br>
                            <div className="flex justify-center">
                                <Button
                                    className="saveButton"
                                    onClick={this.submitFormTransferDocuments}
                                    disabled={
                                        !dataCostProgram || !dataSN || !dataItemID || !dataDetails || !dataBranch || !dataAgency || !dataUser || !file
                                    }
                                >
                                    Save
                                </Button>
                            </div>
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(TransferDocuments);
