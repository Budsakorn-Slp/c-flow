import React from 'react';
import { Header, Input, Icon, Button, Container, Divider, Grid } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class formLoginViews extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: '',
        };
    }

    onChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        this.setState({ [name]: value });
    };

    submitData = () => {
        const { email, password } = this.state;
        this.props.submitData(email, password);
    };
    officeLogin = () => {
        this.props.login();
    };

    render() {
        const { email, password } = this.state;
        return (
            <React.Fragment>
                <div>
                    <Header className="textheader" as="h1" textAlign="center">
                        <Icon name="chart pie" color="orange" />
                        PRODLine
                    </Header>
                    <br />
                    <br />
                    <br />
                    <div className="module loginPD withborder">
                        <br />
                        <Container className="textcontainer" textAlign="center">
                            Log in with your email and password
                        </Container>
                        <br />
                        <Grid>
                            <Grid.Row className={'stylemail'}>
                                <Grid.Column>
                                    <Input placeholder="Your Email address or ID" onChange={this.onChange} name={'email'} value={email} autoComplete={'off'} />
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row className={'stylepassword'}>
                                <Grid.Column>
                                    <Input
                                        placeholder="Password"
                                        type="password"
                                        onChange={this.onChange}
                                        name={'password'}
                                        value={password}
                                        autoComplete={'off'}
                                    />
                                </Grid.Column>
                            </Grid.Row>
                            <Grid.Row>
                                <Grid.Column width={16} align="center">
                                    <Button className={'loginbutton'} position="center" onClick={this.submitData} disabled={!email || !password} size="small">
                                        LOG IN
                                    </Button>
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                        <br />
                        <Divider />
                        <br />
                        <Grid.Row>
                            <Grid.Column width={16} align="center">
                                <Button icon labelPosition="left" className={'officelogin'} color="orange" onClick={this.officeLogin} size="small">
                                    <Icon name="microsoft" size="large" />
                                    LOG IN WITH OFFICE 365
                                </Button>
                            </Grid.Column>
                        </Grid.Row>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(formLoginViews);
