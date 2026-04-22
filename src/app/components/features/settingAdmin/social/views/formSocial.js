import React from 'react'
import { Form, Button } from 'semantic-ui-react'
import { t, translate } from 'react-switch-lang'
import FileBase64 from 'react-file-base64'

class FormSocial extends React.Component {
    constructor(props) {
        super(props)
        const { data } = this.props
        console.log('data', data)
        this.state = {
            socialName: data ? data.name : '',
            description: data ? data.description : '',
            imageIcon: data ? data.base64 : '',
            refUrl: data ? data.refUrl : ''
        }
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    onClickSave = () => {
        const { socialName, description, imageIcon, refUrl } = this.state
        let body = {
            name: socialName,
            description: description,
            base64: imageIcon,
            refUrl: refUrl
        }
        this.props.onSubmit(body)
    }
    getFiles(typeFile, files) {
        try {
            this.setState({ imageIcon: files.base64 })
        } catch (error) {
            console.log(error)
        }
    }

    validate = () => {
        const { imageIcon } = this.state
        return Object.keys(imageIcon).length === 0 ? true : false
    }
    backToPageSocial = () => {
        this.props.backToPageSocial()
    }
    render() {
        const { socialName, description, imageIcon, name, refUrl } = this.state
        const { title } = this.props
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div>
                            <div className="text-black text-4xl">{title}</div>
                            <hr className="my-4" />
                            <br></br>

                            <Form>
                                <Form.Input
                                    // required
                                    label={t('social.name')}
                                    placeholder={t('social.name')}
                                    name="socialName"
                                    value={socialName}
                                    // width={6}
                                    onChange={this.onChange}
                                />
                                <Form.Input
                                    // required
                                    label={t('social.description')}
                                    placeholder={t('social.description')}
                                    name="description"
                                    value={description}
                                    // width={6}
                                    onChange={this.onChange}
                                />
                                <Form.Input
                                    // required
                                    label={t('social.refUrl')}
                                    placeholder={`${t('social.refUrl')} (ex. http://www.example.com)`}
                                    name="refUrl"
                                    value={refUrl}
                                    // width={6}
                                    onChange={this.onChange}
                                />
                                <div className="w-[37.5%]">
                                    <p className="text-black">{t('social.imageIcon')}</p>
                                    <p>{name}</p>

                                    <FileBase64 multiple={false} onDone={this.getFiles.bind(this, name)} />
                                </div>
                                <br></br>
                                <div>
                                    <img alt="" src={imageIcon} />
                                </div>
                            </Form>
                            <div className="flex justify-end  ">
                                <Button
                                    className="saveButton"
                                    onClick={this.onClickSave}
                                    disabled={!socialName || !description || !imageIcon || !refUrl}
                                >
                                    {t('common.save')}
                                </Button>
                                <Button className="backButton" onClick={this.props.backToPageSocial}>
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

export default translate(FormSocial)
