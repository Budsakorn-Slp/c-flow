import React from 'react'
import { Grid, Button, Form, Input, Modal, Checkbox } from 'semantic-ui-react'
import { getLanguage, translate } from 'react-switch-lang'


class UserListModal extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            dataCus: [],
            isDefault: true,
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
            let test = this.props.customerData.filter(d => (d.empId && d.empId.toLowerCase().search(value.toLowerCase()) >= 0)
                || (d.fullNameEN && d.fullNameEN.toLowerCase().search(value.toLowerCase()) >= 0)
                || (d.fullNameTH && d.fullNameTH.search(value.toLowerCase()) >= 0)
                || (d.team && d.team.costCenterId && d.team && d.team.costCenterId.toLowerCase().search(value.toLowerCase()) >= 0)
                || (d.team && d.team.costCenterName && d.team && d.team.costCenterName.toLowerCase().search(value.toLowerCase()) >= 0)


            )
            this.setState({ dataCus: test })
        } else if (value === "") {
            let { dataCus } = this.state
            dataCus.push(...this.props.customerData)
        }
    }
    onClickSelect(data) {
        this.props.onSelectData(data)
        this.closeAction()
    }

    closeAction = () => {
        this.setState({ isDefault: true, dataCus: [] })
        this.props.closeFunction()
    }

    render() {
        const { open, headerText, t, customerData, canSelectUsers, usersSelectArray } = this.props
        const { dataCus, isDefault } = this.state
        const langEn = getLanguage() === "en"
        if (isDefault && Array.isArray(customerData) && customerData.length > 0 && customerData !== "REQUEST_STATE") {
            this.setDefaultData(customerData)
        }

        return (

            <React.Fragment>

                <Modal
                    open={open}
                // onClose={close}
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
                                </Grid.Row>
                                <Grid.Row>
                                    <Grid.Column width={2}>
                                        <h3 style={{ textAlign: 'center' }}>{t('user.empId')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={7}>
                                        <h3 style={{ textAlign: 'center' }}>{t('user.fullname')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={3}>
                                        <h3 style={{ textAlign: 'center' }}>{t('user.costCenterId')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={3}>
                                        <h3 style={{ textAlign: 'center' }}>{t('user.costCenterName')}</h3>
                                    </Grid.Column>
                                    <Grid.Column width={1}>

                                    </Grid.Column>
                                </Grid.Row>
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
                                            dataCus && Array.isArray(dataCus) &&
                                            dataCus.map((d, i) => {
                                                const isSelect = Array.isArray(usersSelectArray) && usersSelectArray.length > 0 ? usersSelectArray.find(b => b.id === d.id) : false
                                                return <Grid.Row key={i}>
                                                    <Grid.Column width={2}><p className="viewSummaryHeader" style={{ textAlign: 'center' }}>{d.empId}</p></Grid.Column>
                                                    <Grid.Column width={7}><p className="viewSummaryHeader">{langEn ? d.fullNameEN ? d.fullNameEN.toUpperCase() : "-" : d.fullNameTH ? d.fullNameTH : "-"}</p></Grid.Column>
                                                    <Grid.Column width={3}><p className="viewSummaryHeader" style={{ textAlign: 'center' }}>{d.team && d.team.costCenterId ? d.team.costCenterId : "-"}</p></Grid.Column>
                                                    <Grid.Column width={3}><p className="viewSummaryHeader" >{d.team && d.team.costCenterName ? d.team.costCenterName : "-"}</p></Grid.Column>
                                                    {
                                                        canSelectUsers ?
                                                            <Grid.Column width={1}>
                                                                {/* <Button icon="check" className="btnView"
                                                                onClick={() => this.onClickSelect(d)} /> */}
                                                                <Checkbox
                                                                    id={d.id}
                                                                    name={"selectUser"}
                                                                    checked={isSelect ? true : false}
                                                                    onChange={this.props.onChange}
                                                                />
                                                            </Grid.Column>
                                                            :
                                                            <Grid.Column width={1}><Button icon="check" className="btnView"
                                                                onClick={() => this.onClickSelect(d)} />
                                                            </Grid.Column>


                                                    }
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
                        {/* {actions} */}
                        <Button className={"btnAddText rd"}
                            onClick={this.closeAction} >{t('common.close')}</Button>
                    </Modal.Actions>
                </Modal>

            </React.Fragment >
        )
    }
}

UserListModal.defaultProps = {
    canSelectUsers: false
}
export default translate(UserListModal)