import React from 'react';
import { Grid, Button, Form, Input, Modal } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class CustomerListModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            dataCus: [],
            isDefault: true,
        };
    }
    onClickReGen = () => {
        this.props.onClickReGenCode(this.props.id);
    };
    setDefaultData = (dataDD) => {
        let { dataCus } = this.state;
        dataCus.push(...dataDD);
        this.setState({ isDefault: false });
        return dataCus;
    };
    onChange = (e, { name, value }) => {
        // let { dataCus } = this.state
        if (name === 'search') {
            let test = this.props.customerData.filter(
                (d) => d.accountNum.toLowerCase().search(value.toLowerCase()) >= 0 || d.custName.toLowerCase().search(value.toLowerCase()) >= 0,
            );
            this.setState({ dataCus: test });
        } else if (value === '') {
            let { dataCus } = this.state;
            dataCus.push(...this.props.customerData);
        }
    };
    onClickSelect(data) {
        this.props.onCustomerSearchSuccess(data);
    }

    render() {
        const { open, headerText, actions, close, t, customerData } = this.props;
        const { dataCus, isDefault } = this.state;
        if (isDefault && customerData.length > 0 && customerData !== 'REQUEST_STATE') {
            this.setDefaultData(customerData);
        }

        return (
            <React.Fragment>
                <Modal open={open} onClose={close}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content>
                        <React.Fragment>
                            <Grid>
                                <Grid.Row>
                                    <Grid.Column width={5}>
                                        <p>{t('common.search')}</p>
                                        <Form.Field control={Input} onChange={this.onChange} name="search" />
                                    </Grid.Column>
                                </Grid.Row>
                                <Grid.Row>
                                    <Grid.Column width={2}>
                                        <h3 style={{ textAlign: 'center' }}>{t('common.accountNum')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={7}>
                                        <h3 style={{ textAlign: 'center' }}>{t('common.custName')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={3}>
                                        <h3 style={{ textAlign: 'center' }}>{t('common.custGroup')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={3}>
                                        <h3 style={{ textAlign: 'center' }}>{t('common.currency')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={1}></Grid.Column>
                                </Grid.Row>
                            </Grid>
                        </React.Fragment>
                    </Modal.Content>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            {/* {content} */}
                            <React.Fragment>
                                <div className={''} style={{ maxHeight: '300px', overflowX: 'hidden', overflowY: 'auto' }}>
                                    <Grid>
                                        {dataCus &&
                                            Array.isArray(dataCus) &&
                                            dataCus.map((d, i) => {
                                                return (
                                                    <Grid.Row key={i}>
                                                        <Grid.Column width={2}>
                                                            <p className="viewSummaryHeader" style={{ textAlign: 'center' }}>
                                                                {d.accountNum}
                                                            </p>
                                                        </Grid.Column>
                                                        <Grid.Column width={7}>
                                                            <p className="viewSummaryHeader">{d.custName}</p>
                                                        </Grid.Column>
                                                        <Grid.Column width={3}>
                                                            <p className="viewSummaryHeader" style={{ textAlign: 'center' }}>
                                                                {d.custGroup}
                                                            </p>
                                                        </Grid.Column>
                                                        <Grid.Column width={3}>
                                                            <p className="viewSummaryHeader" style={{ textAlign: 'center' }}>
                                                                {d.currency}
                                                            </p>
                                                        </Grid.Column>
                                                        <Grid.Column width={1}>
                                                            <Button icon="check" className="btnView" onClick={() => this.onClickSelect(d)} />
                                                        </Grid.Column>
                                                        {/* <Grid.Column width={10}>
                                                    <p className="viewSummaryHeader">{d.genCode}</p>
                                                </Grid.Column>
                                                <Grid.Column width={6}>
                                                    {
                                                        d.isSuccess ?
                                                            <Icon name="check" color="green" size='big' />
                                                            :
                                                            <Icon name="delete" color="red" size='big' />

                                                    }
                                                </Grid.Column>
                                                {
                                                    !d.isSuccess &&
                                                    <Grid.Column width={16}>
                                                        <Label as='a' basic color='red' pointing>{d.message} </Label>
                                                    </Grid.Column>
                                                } */}
                                                    </Grid.Row>
                                                );
                                            })}
                                    </Grid>
                                </div>
                            </React.Fragment>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>{actions}</Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default translate(CustomerListModal);
