import React from 'react'
import { Form, Button, Checkbox, TextArea } from 'semantic-ui-react'
import { t, translate } from 'react-switch-lang'

class CrateJobView extends React.Component {
    constructor(props) {
        super(props)
        const { datas } = this.props

        this.state = {
            // canEdit: false,
            nameTh: datas ? datas.nameTh : '',
            nameEn: datas ? datas.nameEn : '',
            descriptionTh: datas ? datas.descriptionTh : '',
            descriptionEn: datas ? datas.descriptionEn : '',
            salaryRange: datas ? datas.salaryRange : '',
            isActive: datas ? datas.isActive : false,
            isPermanent: datas ? datas.isPermanent : false,
            
            jobDescriptionTh: datas ? datas.jobDescriptionTh: '',
            jobDescriptionEn: datas ? datas.jobDescriptionEn: '',
            id: '1234',
        }
    }
    onChange = (e, { name, value, checked }) => {
        console.log(name, value, checked)
        if (name === 'isActive') {
            this.setState({ [name]: checked })
        } else if (name === 'isPermanent') {
            this.setState({ [name]: checked })
        } else {
            this.setState({ [name]: value })
        }
    }
    onClickSave = () => {
        const { canEdit, nameTh, nameEn, descriptionTh, descriptionEn, isActive, isPermanent, salaryRange, jobDescriptionEn,jobDescriptionTh } = this.state

        let body = {
            canEdit: canEdit,
            nameTh: nameTh,
            nameEn: nameEn,
            descriptionTh: descriptionTh,
            descriptionEn: descriptionEn,
            isActive: isActive,
            isPermanent: isPermanent,
            salaryRange: salaryRange,
            jobDescriptionEn: jobDescriptionEn,
            jobDescriptionTh: jobDescriptionTh
        }

        this.setState({ nameTh: '', nameEn: '', descriptionTh: '', descriptionEn: '', salaryRange: '', isActive: false, isPermanent: false, jobDescriptionEn: '', jobDescriptionTh: ''})
        this.props.onClickSave(body)
    }

    render() {
        const { nameTh, nameEn, descriptionTh, descriptionEn, isActive, isPermanent, salaryRange } = this.state
        const { title } = this.props

        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div>
                            <div className="text-4xl text-black">{title}</div>
                            <hr className="my-4" />
                            <br></br>

                            <Form>
                                <Form.Group>
                                    <Form.Input
                                        label={t('social.name') + '(' + t('user.th') + ')'}
                                        placeholder={t('social.name') + '(' + t('user.th') + ')'}
                                        name="nameTh"
                                        value={nameTh}
                                        width={8}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                    <Form.Input
                                        label={t('social.name') + '(' + t('user.en') + ')'}
                                        placeholder={t('social.name') + '(' + t('user.en') + ')'}
                                        name="nameEn"
                                        value={nameEn}
                                        width={8}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Input
                                        control={TextArea}
                                        row={3}
                                        label={t('social.description') + '(' + t('user.th') + ')'}
                                        placeholder={t('social.description') + '(' + t('user.th') + ')'}
                                        name="descriptionTh"
                                        value={descriptionTh}
                                        width={8}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                    <Form.Input
                                        control={TextArea}
                                        row={3}
                                        label={t('social.description') + '(' + t('user.en') + ')'}
                                        placeholder={t('social.description') + '(' + t('user.en') + ')'}
                                        name="descriptionEn"
                                        value={descriptionEn}
                                        width={8}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                </Form.Group>
                                <Form.Group>
                                    <Form.Input
                                        label={t('job.salaryRange')}
                                        placeholder={t('job.salaryRange')}
                                        name="salaryRange"
                                        value={salaryRange}
                                        width={8}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                </Form.Group>
                                <Form.Field>
                                    <Checkbox
                                        label="isActive"
                                        name="isActive"
                                        value={isActive}
                                        checked={isActive}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                </Form.Field>
                                <Form.Field>
                                    <Checkbox
                                        label="isPermanent"
                                        name="isPermanent"
                                        value={isPermanent}
                                        checked={isPermanent}
                                        onChange={this.onChange}
                                        disabled={title === 'view'}
                                    />
                                </Form.Field>
                                
    
                            </Form>
                            

                            <div className="flex justify-end">
                                <Button className="saveButton" onClick={this.onClickSave} disabled={title === 'view'}>
                                    {t('common.save')}
                                </Button>
                                <Button className="backButton" onClick={this.props.onClickBack}>
                                    {t('common.back')}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default translate(CrateJobView)
