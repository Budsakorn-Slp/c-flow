import React from 'react'
import { Modal, Grid, Form, Input } from 'semantic-ui-react'
import { getLanguage } from 'react-switch-lang'

class InputMessageModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isOpenRejectDialog: false,
            messageReject: ''
        }
    }
    convertText = (headerText, isEnglish) => {
        let text = ''
        if (isEnglish) {
            text = headerText === 'Question' ? 'Question' : headerText === 'Reject' ? 'Reject' : headerText
        } else {
            text = headerText === 'Question' ? 'ตรวจสอบข้อมูล' : headerText === 'Reject' ? 'ปฏิเสธ' : headerText
        }
        return text
    }
    render() {
        const { open, headerText, actions, message, onChangeMessage } = this.props
        const isEnglish = getLanguage() === 'en' ? true : false
        const header = this.convertText(headerText, isEnglish)

        return (
            <React.Fragment>
                <Modal open={open}>
                    <Modal.Header>{header}</Modal.Header>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            {/* {content} */}
                            <Form>
                                <Grid>
                                    <Grid.Row>
                                        <Grid.Column width={16}>
                                            <p className="text-2xl">{isEnglish ? 'Message' : 'ข้อความ'}</p>
                                            <Form.Field
                                                autoComplete="off"
                                                placeholder={isEnglish ? 'Input message' : 'ระบุข้อความ'}
                                                control={Input}
                                                onChange={onChangeMessage}
                                                name="message"
                                                value={message}
                                            />
                                        </Grid.Column>
                                    </Grid.Row>
                                </Grid>
                            </Form>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>{actions}</Modal.Actions>
                </Modal>
            </React.Fragment>
        )
    }
}

export default InputMessageModal
