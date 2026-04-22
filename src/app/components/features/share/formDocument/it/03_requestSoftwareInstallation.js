// import { Description } from '@material-ui/icons';
import React, { Component } from 'react'
import { t } from 'react-switch-lang'
import { Form, Icon, Button, TextArea, Select, Table } from 'semantic-ui-react'
import UploadFileFormByForm from '../../../share/uploadFileFormByForm'

class requestSoftwareInstallation extends Component {
    constructor(props) {
        super(props)
        this.state = {
            User: '',
            description: '',
            propNo: '',
            file: [],
            isFile: false,
            dataFile: [],
            // exampleData: [
            //     {
            //         codeAD: 'IT-SW-000000',
            //         name: 'โปรแกรม Microsoft Office',
            //         DescriptionAD: 'โปรแกรม Microsoft Office',
            //         expenses: '12500'
            //     },
            //     {
            //         codeAD: 'IT-SW-000001',
            //         name: 'โปรแกรม Sketchup',
            //         DescriptionAD: 'โปรแกรม Sketchup',
            //         expenses: '9308'
            //     },
            //     {
            //         codeAD: 'IT-SW-000002',
            //         name: 'โปรแกรม Solidworks',
            //         DescriptionAD: 'โปรแกรม Solidworks',
            //         expenses: '1'
            //     }
            // ],
            allItem: [
                {
                    ITEMID: '0',
                    ITEMNAME: 'โปรแกรม Microsoft Office',
                    DESCRIPTIONAD: 'โปรแกรม Microsoft Office',
                    EXPENSES: '12500'
                },
                {
                    ITEMID: '2',
                    ITEMNAME: 'โปรแกรม Sketchup',
                    DESCRIPTIONAD: 'โปรแกรม Sketchup',
                    EXPENSES: '9308'
                },
                {
                    ITEMID: '3',
                    ITEMNAME: 'โปรแกรม Sketchup',
                    DESCRIPTIONAD: 'โปรแกรม Solidworks',
                    EXPENSES: '1'
                }
            ],
            itemsOption: [
                { key: 'CIG00', value: '0', text: 'โปรแกรม Microsoft Office' },
                { key: 'CIG02', value: '2', text: 'โปรแกรม Sketchup' },
                { key: 'CIG03', value: '3', text: 'โปรแกรม Sketchup' }
            ],
            options: [
                { key: 'a', text: 'MEMBER1', value: 'MEMBER1' },
                { key: 'b', text: 'MEMBER2', value: 'MEMBER2' },
                { key: 'c', text: 'MEMBER4', value: 'MEMBER4' },
                { key: 'd', text: 'MEMBER5', value: 'MEMBER5' },
                { key: 'e', text: 'MEMBER6', value: 'MEMBER6' },
                { key: 'f', text: 'MEMBER7', value: 'MEMBER7' }
            ],
            Data1: [{ text: 'รหัสหน่วยงานต้นสังกัด', value: 'CC11200' }],
            Data2: [{ text: 'หน่วยงานต้นสังกัด', value: 'ฝ่ายเทคโนโลยีสารสนเทศ' }],
            datas: []
        }
    }

    onChange = (e, { name, value, checked }) => {
        console.log(name, value)
        this.setState({ [name]: value })
        if (name === 'radioLeft' && checked) {
            this.setState({ [name]: checked, radioRight: false })
        }
        if (name === 'radioRight' && checked) {
            this.setState({ [name]: checked, radioLeft: false })
        }
    }
    onClickSubmit = () => {
        let message = this.state.User + '||' + this.state.description + '||' + this.state.propNo

        window.alert(message)
        this.setState({ User: '', description: '', propNo: '' })
    }
    onClickAdd = (itemId) => {
        const { datas, allItem } = this.state
        let datas2 = datas
        if (itemId) {
            for (let i = 0; i < itemId.length; i++) {
                let bodydel = allItem.filter((s) => s.ITEMID === itemId[i])
                bodydel = bodydel[0]
                datas2.push(bodydel)
            }

            this.setState({ datas: datas2, approveHolder: [] })
        }
    }
    onClickDelete = (itemId) => {
        const { datas } = this.state
        let bodydel = datas.filter((s) => s.ITEMID !== itemId)
        this.setState({ datas: bodydel, item: '' })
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
        const { options, Data1, Data2, agency, Code, datas, User, Description, dataFile, itemsOption, item } = this.state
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
                                    name="User"
                                    value={User}
                                    label={t('it.requesto')}
                                    options={options}
                                    placeholder="Requester"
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
                            <Form.Field label={t('it.lsicense')} />
                            <Form.Group>
                                <Form.Field
                                    width={10}
                                    fluid
                                    label=""
                                    control={Select}
                                    name="item"
                                    value={item}
                                    options={itemsOption}
                                    onChange={this.onChange}
                                    search
                                    selection
                                    clearable
                                />

                                <Button className="add  " onClick={() => this.onClickAdd(item)}>
                                    {t('generalAdmin.add')}
                                </Button>
                            </Form.Group>
                            {Array.isArray(datas) && datas.length > 0 && (
                                <Table celled>
                                    <Table.Header>
                                        <Table.Row>
                                            <Table.HeaderCell>{t('it.deviceID')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('it.adname')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('it.description')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('it.expenses')}</Table.HeaderCell>
                                            <Table.HeaderCell></Table.HeaderCell>
                                        </Table.Row>
                                    </Table.Header>
                                    {Array.isArray(datas) &&
                                        datas.length > 0 &&
                                        datas.map((s, i) => {
                                            return (
                                                <Table.Body key={i}>
                                                    <Table.Row>
                                                        <Table.Cell>{s.ITEMID ? s.ITEMID : ''}</Table.Cell>
                                                        <Table.Cell>{s.ITEMNAME ? s.ITEMNAME : ''}</Table.Cell>
                                                        <Table.Cell>{s.DESCRIPTIONAD ? s.DESCRIPTIONAD : ''}</Table.Cell>
                                                        <Table.Cell>{s.EXPENSES ? s.EXPENSES : ''}</Table.Cell>
                                                        <Table.Cell>
                                                            {
                                                                <Button className="!bg-transparent" onClick={() => this.onClickDelete(s.ITEMID)} Icon>
                                                                    <Icon name="trash alternate" />
                                                                </Button>
                                                            }
                                                        </Table.Cell>
                                                    </Table.Row>
                                                </Table.Body>
                                            )
                                        })}
                                </Table>
                            )}
                            <div className="ml-4">
                                <Form.Group unstackable widths={4}>
                                    <label for="name">{t('it.sum')} :</label>
                                    <Form.Input placeholder="sum" type="text" disabled />
                                </Form.Group>
                            </div>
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
                                <div className="text-3xl">Work flow status</div>
                            </div>
                            <div className="!m-2.5 !flex !justify-center">
                                <Button className="saveButton" type="submit" onClick={this.onClickSubmit}>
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
export default requestSoftwareInstallation
