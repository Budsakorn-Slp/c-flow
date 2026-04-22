import React, { Component } from 'react'
import { t } from 'react-switch-lang'
import { Form, Button, TextArea, Select } from 'semantic-ui-react'
import UploadFileFormByForm from '../../../share/uploadFileFormByForm'
class internalRecords extends Component {
    constructor(props) {
        super(props)
        this.state = {
            User: '',
            description: '',
            file: [],
            isFile: false,
            dataFile: [],
            options: [
                { key: 'a', text: 'MEMBER1', value: 'MEMBER1' },
                { key: 'b', text: 'MEMBER2', value: 'MEMBER2' },
                { key: 'c', text: 'MEMBER4', value: 'MEMBER4' },
                { key: 'd', text: 'MEMBER5', value: 'MEMBER5' },
                { key: 'e', text: 'MEMBER6', value: 'MEMBER6' },
                { key: 'f', text: 'MEMBER7', value: 'MEMBER7' }
            ],
            Data1: [{ text: 'รหัสหน่วยงานต้นสังกัด', value: 'CC11200' }],
            Data2: [{ text: 'หน่วยงานต้นสังกัด', value: 'ฝ่ายเทคโนโลยีสารสนเทศ' }]
        }
    }

    onChange = (e, { name, value, checked }) => {
        this.setState({ [name]: value })
    }
    onClickSubmit = () => {
        let message = this.state.User + '||' + this.state.description

        window.alert(message)
        this.setState({ User: '', description: '' })
    }
    onClickAddFile = () => {
        const { file } = this.state
        let data23 = this.state.dataFile
        data23.push(file)

        this.setState({ dataFile: data23 })
    }
    onSetFile = (datas) => {
        this.setState({ file: datas[datas.length - 1] })
    }
    delFile = (indexx) => {
        const { dataFile } = this.state
        let datas2 = dataFile.filter((s, i) => i !== indexx)
        this.setState({ dataFile: datas2 })
    }
    previewFile = (i) => {
        console.log(i)
    }

    render() {
        const { options, Data1, Data2, agency, Code, User, Description, dataFile } = this.state
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm !p-5">
                        <h5 className="!text-5xl !text-black !mb-3">INSERT</h5>
                        <div>
                            <hr width="100%"></hr>
                        </div>
                        <Form>
                            <Form.Group unstackable widths={2}>
                                <Form.Field
                                    required
                                    search
                                    onChange={this.onChange}
                                    control={Select}
                                    label={t('it.requester')}
                                    name="User"
                                    value={User}
                                    options={options}
                                    placeholder="Requester To"
                                />
                            </Form.Group>
                            <Form.Group widths={2}>
                                <Form.Field>
                                    {Data1.map((b, i) => {
                                        return (
                                            <div>
                                                <Form.Input
                                                    required
                                                    label={t('it.agencycode')}
                                                    name="Code"
                                                    onChange={this.onChange}
                                                    value={b.value}
                                                    checked={b.value === Code}
                                                    disabled
                                                />
                                            </div>
                                        )
                                    })}
                                </Form.Field>
                                <Form.Field>
                                    {Data2.map((b, i) => {
                                        return (
                                            <div>
                                                <Form.Input
                                                    required
                                                    label={t('it.agency')}
                                                    name="agency"
                                                    onChange={this.onChange}
                                                    value={b.value}
                                                    checked={b.value === agency}
                                                    disabled
                                                />
                                            </div>
                                        )
                                    })}
                                </Form.Field>
                            </Form.Group>
                            <Form.Field
                                id="form-textarea-control-opinion"
                                control={TextArea}
                                name="Description"
                                value={Description}
                                label={t('it.description')}
                                placeholder={t('it.description')}
                            />
                            <UploadFileFormByForm
                                setData={this.onSetFile}
                                onClickAddFile={this.onClickAddFile}
                                dataTable={dataFile}
                                delFile={this.delFile}
                                previewFile={this.previewFile}
                            />
                            <div>
                                <hr width="100%"></hr>
                            </div>
                            <div className="pt-5">
                                <div className="text-3xl pb-2.5">Work flow status</div>
                            </div>
                            <div className="!m-2.5 !flex !justify-center">
                                <Button className="saveButton" type="submit">
                                    {t('it.save')}
                                </Button>
                            </div>
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default internalRecords
