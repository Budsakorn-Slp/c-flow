import React from 'react'
import { Modal, Grid, Form } from 'semantic-ui-react'
import UploadFileForm from '../../share/uploadFileForm'

class UploadFileModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isOpenRejectDialog: false
            // messageReject: "",
        }
    }

    render() {
        const {  open, headerText, actions, name, onSetFile, showFileType, updateData } = this.props
        return (
            <React.Fragment>
                <Modal open={open}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content>
                        <Modal.Description>
                            {/* {content} */}
                            <Form>
                                <Grid>
                                    <Grid.Row>
                                        <Grid.Column width={16}>
                                            <UploadFileForm
                                                // name={t('drawing.attachFile')}
                                                name={name}
                                                setData={onSetFile}
                                                isShowFileType={showFileType}
                                                updateData={updateData}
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

export default UploadFileModal
