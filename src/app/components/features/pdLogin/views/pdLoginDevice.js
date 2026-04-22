import React from 'react';
import { Header, Input, Icon, Button, Container, Grid } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';
import { projectName } from 'Lib';

class FormLoginDevice extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            dName: '',
        };
    }

    onChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        this.setState({ [name]: value });
    };

    submitData = () => {
        const { dName } = this.state;
        this.props.submitData(dName);
    };
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            const { dName } = this.state;
            this.props.submitData(dName);
        }
    };

    render() {
        const { dName } = this.state;
        return (
            <React.Fragment>
                <div>
                    <Header className="textheader" as="h1" textAlign="center">
                        <Icon name="chart pie" color="orange" />
                        {projectName}
                    </Header>
                    <br />
                    <br />
                    <br />
                    <div className="module loginPD withborder">
                        <br />
                        <Container className="textcontainer" textAlign="center">
                            Log in with device name
                        </Container>
                        <br />
                        <Grid>
                            <Grid.Row className={'stylemail'}>
                                <Grid.Column>
                                    <Input
                                        placeholder="Device name"
                                        onChange={this.onChange}
                                        name={'dName'}
                                        value={dName}
                                        autoComplete={'off'}
                                        onKeyPress={this.handleKeyPress}
                                    />
                                </Grid.Column>
                            </Grid.Row>

                            <Grid.Row>
                                <Grid.Column width={16} align="center">
                                    <Button className={'loginbutton'} position="center" onClick={this.submitData} disabled={!dName} size="small">
                                        LOG IN
                                    </Button>
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                        <br />
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(FormLoginDevice);
