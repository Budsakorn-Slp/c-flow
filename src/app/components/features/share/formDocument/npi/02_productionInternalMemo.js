
import React from 'react';
import { translate, t } from 'react-switch-lang';
import { Input, Form, Button,  Select,  Label } from 'semantic-ui-react';
import { Editor } from 'react-draft-wysiwyg';
import { EditorState } from 'draft-js';
import UploadFileFormByForm from '../../../share/uploadFileFormByForm';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
class productionInternalMemo extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            section: '',
            agency: '',
            edit: '',
            request: '',
            editorState: EditorState.createEmpty(),
            file: [],
            dataFile: [],
            isFile: false
        };
    }
    onChangePeople = (e, { name, value }) => {
        console.log('onChange', name);
        console.log('onChangevalue', value);
        this.setState({ [name]: value });
        this.setValue();
    };
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value });
    };
    // onEditorStateChange = (e, { name, value }) => {
    //     this.setState({ [name]: value });
    // };
    setValue = () => {
        this.setState({ people: !this.state.people });
        console.log('this.state.people', this.state.people);
    };
    onClickSubmit = () => {
        let message = this.state.request + '|| ' + this.state.agency + '|| ' + this.state.section + '|| ' + this.state.editorState;
        window.alert(message);
        this.setState({
            section: '',
            agency: '',
            editorState: '',
            request: ''
        });
    };
    onEditorStateChange = (editorState) => {
        this.setState({
            editorState
        });
        console.log(this.state.editorState);
    };
    onClickAddFile = () => {
        const { file } = this.state;
        let data23 = this.state.dataFile;
        data23.push(file);

        this.setState({ dataFile: data23 });
    };
    delFile = (indexx) => {
        const { dataFile } = this.state;
        let datas2 = dataFile.filter((s, i) => i !== indexx);
        this.setState({ dataFile: datas2 });
    };
    onSetFile = (datas) => {
        this.setState({ file: datas[datas.length - 1] });
    };

    render() {
        const countryOptions = [
            { key: 'nn', value: 'nn', text: '---Select---:null' },
            { key: 'nn1', value: 'nn1', text: '---Select---:null:null' },
            { key: 'nn2', value: 'nn2', text: '---Select---' },
            { key: 'nn3', value: 'nn3', text: 'null:---Select---' },
            { key: 'af', value: 'af', text: 'Afghanistan' },
            { key: 'ax', value: 'ax', text: 'Aland Islands' },
            { key: 'al', value: 'al', text: 'Albania' },
            { key: 'dz', value: 'dz', text: 'Algeria' },
            { key: 'as', value: 'as', text: 'American Samoa' },
            { key: 'ad', value: 'ad', text: 'Andorra' },
            { key: 'ao', value: 'ao', text: 'Angola' },
            { key: 'ai', value: 'ai', text: 'Anguilla' },
            { key: 'ag', value: 'ag', text: 'Antigua' },
            { key: 'ar', value: 'ar', text: 'Argentina' },
            { key: 'am', value: 'am', text: 'Armenia' },
            { key: 'aw', value: 'aw', text: 'Aruba' },
            { key: 'au', value: 'au', text: 'Australia' },
            { key: 'at', value: 'at', text: 'Austria' },
            { key: 'az', value: 'az', text: 'Azerbaijan' },
            { key: 'bs', value: 'bs', text: 'Bahamas' },
            { key: 'bh', value: 'bh', text: 'Bahrain' },
            { key: 'bd', value: 'bd', text: 'Bangladesh' },
            { key: 'bb', value: 'bb', text: 'Barbados' },
            { key: 'by', value: 'by', text: 'Belarus' },
            { key: 'be', value: 'be', text: 'Belgium' },
            { key: 'bz', value: 'bz', text: 'Belize' },
            { key: 'bj', value: 'bj', text: 'Benin' }
        ];
        const { section, agency, editorState, request,  dataFile } = this.state;

        return (
            <React.Fragment>
                <div className=" mainForm">
                    <div className="secondForm">
                        <Form>
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('purchase.request')}
                                    width={8}
                                    name="request"
                                    value={request}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />

                                <Form.Field
                                    control={Input}
                                    label={t('purchase.agency')}
                                    width={8}
                                    placeholder={t('purchase.agency')}
                                    disabled={true}
                                    name="agency"
                                    value={agency}
                                    onChange={this.onChange}
                                />
                            </Form.Group>
                            <Form.Field
                                control={Input}
                                name="section"
                                value={section}
                                label={t('npi.section')}
                                placeholder={t('npi.section')}
                                onChange={this.onChange}
                            />

                            {/* <Form.Field
                                required
                                label="Description"
                                control={TextArea}
                                // label="กลุ่มสินค้าที่ขาย (อ้าง Vendor หรือ Material Group)"
                                placeholder="กรุณาระบุเหตุผล"
                                onChange={this.onChange}
                                name="description"
                                value={description}
                            /> */}
                            <Label className="!bg-inherit !text-[16px] !text-black !font-bold !p-0" required>
                                {t('purchase.description')}
                            </Label>
                            <div className="border border-black">
                                <Editor
                                    editorState={editorState}
                                    toolbarClassName="toolbarClassName"
                                    wrapperClassName="wrapperClassName"
                                    editorClassName="editorClassName"
                                    // onEditorStateChange={this.onEditorStateChange}
                                    onEditorStateChange={(editorState) => this.onEditorStateChange(editorState)}
                                />
                            </div>
                            <hr className="mb-8 mt-5" />

                            <UploadFileFormByForm
                                setData={this.onSetFile}
                                onClickAddFile={this.onClickAddFile}
                                dataTable={dataFile}
                                delFile={this.delFile}
                            />
                            <h2>Work flow status</h2>
                        </Form>
                        <div className="mainForm ">
                            <Button className="saveButton" onClick={this.onClickSubmit}>
                                Save
                            </Button>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
productionInternalMemo.defaultProps = {};
export default translate(productionInternalMemo);
