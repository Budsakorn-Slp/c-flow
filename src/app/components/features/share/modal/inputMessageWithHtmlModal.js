import React from 'react';
import { Modal, Grid, Form } from 'semantic-ui-react';
import { FieldInputHtml } from '../../../../components/features/share/inputForm';

class InputMessageWithHtmlModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpenRejectDialog: false,
            // messageReject: "",
        };
    }

    render() {
        const { open, headerText, actions, message, onChangeMessage, subContent, mode } = this.props;
        return (
            <React.Fragment>
                <Modal open={open}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            {/* {content} */}
                            <Form>
                                <Grid>
                                    <Grid.Row>
                                        <Grid.Column width={16}>
                                            <FieldInputHtml
                                                onChange={onChangeMessage}
                                                configCustom={{
                                                    isSubject: true,
                                                    isRequired: mode === 'REJECT' ? true : false,
                                                    subject: 'Comment',
                                                }}
                                                value={message}
                                            />
                                            {/* <Form.Field
                                                control={Input}
                                                onChange={onChangeMessage}
                                                name="message"
                                                value={message}
                                            /> */}
                                        </Grid.Column>
                                    </Grid.Row>
                                    {mode !== 'REJECT' && subContent}
                                </Grid>
                            </Form>
                        </Modal.Description>
                    </Modal.Content>

                    <Modal.Actions>{actions}</Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default InputMessageWithHtmlModal;
