import React from 'react';
import { Modal, Grid, Label, Icon } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class GenCodeResultModal extends React.Component {
    onClickReGen = () => {
        this.props.onClickReGenCode(this.props.id);
    };
    render() {
        const { open, headerText, actions, close, t, data } = this.props;
        return (
            <React.Fragment>
                <Modal open={open} onClose={close}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            {/* {content} */}
                            <React.Fragment>
                                <Grid>
                                    <Grid.Row>
                                        <Grid.Column width={10}>
                                            <h3>{t('common.itemCode')}</h3>
                                        </Grid.Column>
                                        <Grid.Column width={6}>
                                            <h3>{t('common.itemStatus')}</h3>
                                        </Grid.Column>
                                    </Grid.Row>
                                    {data &&
                                        Array.isArray(data.data) &&
                                        data.data.map((d, i) => {
                                            return (
                                                <Grid.Row>
                                                    <Grid.Column width={10}>
                                                        <p className="viewSummaryHeader">{d.genCode}</p>
                                                    </Grid.Column>
                                                    <Grid.Column width={6}>
                                                        {d.isSuccess ? (
                                                            <Icon name="check" color="green" size="big" />
                                                        ) : (
                                                            <Icon name="delete" color="red" size="big" />
                                                        )}
                                                    </Grid.Column>
                                                    {!d.isSuccess && (
                                                        <Grid.Column width={16}>
                                                            <Label as="a" basic color="red" pointing>
                                                                {d.message}
                                                            </Label>
                                                        </Grid.Column>
                                                    )}
                                                </Grid.Row>
                                            );
                                        })}
                                </Grid>
                            </React.Fragment>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>{actions}</Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default translate(GenCodeResultModal);
