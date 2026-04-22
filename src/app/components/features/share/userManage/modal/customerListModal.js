import React from 'react'
import { Grid, Button, Form, Input, Modal } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'


class CustomerListModal extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            dataCus: [],
            isDefault: true,
            addNewCustomer: false,
        }
    }
    onClickReGen = () => {
        this.props.onClickReGenCode(this.props.id)
    }
    setDefaultData = (dataDD) => {
        let { dataCus } = this.state
        dataCus.push(...dataDD)
        this.setState({ isDefault: false })
        return dataCus
    }
    onChange = (e, { name, value }) => {
        // let { dataCus } = this.state
        if (name === "search") {
            let test = this.props.customerData.filter(d => d.accountNum.toLowerCase().search(value.toLowerCase()) >= 0 || d.custName.toLowerCase().search(value.toLowerCase()) >= 0)
            this.setState({ dataCus: test })
        } else if (value === "") {
            let { dataCus } = this.state
            dataCus.push(...this.props.customerData)
        }
        this.setState({ [name]: value })
    }
    onClickSelect(data) {

        this.props.onCustomerSearchSuccess(data)
        this.props.clearCreateCustomerStatus()
    }
    createNewCustomer = () => {
        const { onCreateCustomer } = this.props
        onCreateCustomer(this.state)
    }

    render() {
        const { open, headerText, actions, close, t, customerData, createCustomerSuccessStatus } = this.props
        const { dataCus, isDefault, addNewCustomer } = this.state
        if (isDefault && customerData.length > 0 && customerData !== "REQUEST_STATE") {
            this.setDefaultData(customerData)
        }

        if (createCustomerSuccessStatus && createCustomerSuccessStatus.result) {
            let data = createCustomerSuccessStatus.data
            this.onClickSelect(data)
        }
        return (


            <React.Fragment>

                <Modal
                    open={open}
                    onClose={close}
                >
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content>
                        <React.Fragment>
                            <Grid>
                                <Grid.Row>
                                    <Grid.Column width={5}>
                                        <p >{t('common.search')}
                                        </p>
                                        <Form.Field
                                            control={Input}
                                            onChange={this.onChange}
                                            name="search"
                                        />
                                    </Grid.Column>
                                    <Grid.Column width={3} verticalAlign={'middle'} style={{ marginTop: '25px' }}>
                                        {
                                            !addNewCustomer ?
                                                <Button icon={"user plus"} className={"btnAdd"} onClick={() => this.setState({ addNewCustomer: true })} /> //New Customer</Button>
                                                :
                                                <Button icon={"search"} className={"btnAddInvert"} onClick={() => this.setState({ addNewCustomer: false })} /> //Search Customer</Button>

                                        }
                                    </Grid.Column>
                                </Grid.Row>
                                {
                                    // dataCus.length === 0 ?
                                    addNewCustomer ?
                                        <React.Fragment>
                                            <Grid.Row>
                                                {/* <Grid.Column width={2}>
                                                    <h3 style={{ textAlign: 'center' }}>{t('common.accountNum')}</h3>
                                                    <Form.Field
                                                        control={Input}
                                                        onChange={this.onChange}
                                                        name={"accountNum"}
                                                        value={this.state.accountNum}
                                                    />
                                                </Grid.Column> */}
                                                <Grid.Column width={7}>
                                                    <h3 style={{ textAlign: 'center' }}>{t('common.custName')}</h3>
                                                    <Form.Field
                                                        control={Input}
                                                        onChange={this.onChange}
                                                        name={"custName"}
                                                        value={this.state.custName}
                                                    />
                                                </Grid.Column>
                                                {/* <Grid.Column width={3}>
                                                    <h3 style={{ textAlign: 'center' }}>{t('common.custGroup')}</h3>
                                                    <Form.Field
                                                        control={Input}
                                                        onChange={this.onChange}
                                                        name={"custGroup"}
                                                        value={this.state.custGroup}
                                                    />
                                                </Grid.Column>
                                                <Grid.Column width={3}>
                                                    <h3 style={{ textAlign: 'center' }}>{t('common.currency')}</h3>
                                                    <Form.Field
                                                        control={Input}
                                                        onChange={this.onChange}
                                                        name={"currency"}
                                                        value={this.state.currency}
                                                    />
                                                </Grid.Column> */}
                                                <Grid.Column width={1} verticalAlign={'middle'} style={{ marginTop: '2.6vh' }}>
                                                    <Button icon={"save"} disabled={!this.state.custName} className={"btnAdd"} onClick={this.createNewCustomer} />
                                                </Grid.Column>
                                            </Grid.Row>
                                            {/* <Grid.Row>
                                                <Grid.Column width={16} textAlign={'center'} style={{ color: 'red' }}>
                                                    {
                                                        t('drawing.notFoundAndInsert')
                                                    }
                                                </Grid.Column>
                                            </Grid.Row> */}
                                        </React.Fragment>


                                        :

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
                                            <Grid.Column width={1}>

                                            </Grid.Column>
                                        </Grid.Row>
                                }

                            </Grid>
                        </React.Fragment>
                    </Modal.Content>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            {/* {content} */}
                            <React.Fragment>
                                <div className={""} style={{ height: '300px', overflowX: 'hidden', overflowY: 'auto' }}>
                                    <Grid>

                                        {
                                            !addNewCustomer && dataCus && Array.isArray(dataCus) &&
                                            dataCus.map((d, i) => {
                                                return <Grid.Row key={i}>
                                                    <Grid.Column width={2}><p className="viewSummaryHeader" style={{ textAlign: 'center', overflowWrap: "break-word" }}>{d.accountNum}</p></Grid.Column>
                                                    <Grid.Column width={7}><p className="viewSummaryHeader">{d.custName}</p></Grid.Column>
                                                    <Grid.Column width={3}><p className="viewSummaryHeader" style={{ textAlign: 'center' }}>{d.custGroup}</p></Grid.Column>
                                                    <Grid.Column width={3}><p className="viewSummaryHeader" style={{ textAlign: 'center' }}>{d.currency}</p></Grid.Column>
                                                    <Grid.Column width={1}><Button icon="check" className="btnView"
                                                        onClick={() => this.onClickSelect(d)} /></Grid.Column>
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

                                            })
                                        }

                                    </Grid>
                                </div>

                            </React.Fragment>

                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>
                        {actions ? actions : <Button className={"btnValidateText"} onClick={this.props.dialogCustomerClose}>{t('common.close')}</Button>}

                    </Modal.Actions>
                </Modal>

            </React.Fragment >
        )
    }
}


export default translate(CustomerListModal)