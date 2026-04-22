import React from 'react';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import { Container, Grid, Form, Image, Button } from 'semantic-ui-react';

class Login extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    toBack = () => {
        this.props.history.go(-1);
    };

    render() {
        return (
            <div>
                <Container>
                    <div>
                        <div style={{ marginTop: '5vh' }}>
                            <div>
                                <Form onKeyPress={this.onKeyPress}>
                                    <Grid>
                                        <Grid.Row>
                                            <Grid.Column width={16} textAlign="center">
                                                <h1>Access denied</h1>
                                            </Grid.Column>
                                        </Grid.Row>
                                        <Grid.Row>
                                            <Grid.Column width={16} textAlign="center">
                                                <Button className="buttonBack" onClick={this.toBack}>
                                                    Cancel
                                                </Button>
                                            </Grid.Column>
                                        </Grid.Row>
                                    </Grid>
                                </Form>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        );
    }
}

export default compose(withRouter)(Login);
