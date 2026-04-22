import React from 'react';
import { Header, Input, Icon, Button, Container, Divider, Grid } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class formLoginViews extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: ''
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
                <div className="containerLogin">
                    <Header className="textHeader" as="h1" textAlign="center">
                        {/* <Icon name="chart pie" color="orange" /> */}
                        <div className="textHeaderCig">CIG</div>
                        <div className="textHeaderHub">HUB</div>
                    </Header>
                    <br />
                    <br />
                    <br />
                    <div className="module loginPD withborder">
                        <div className="textContainer">Sign in</div>
                        <div className="btnContainer">
                            <Button icon labelPosition="left" className={'officeLogin'} color="orange" onClick={this.officeLogin} size="small">
                                <Icon name="microsoft" size="large" />
                                SIGN IN WITH OFFICE 365
                            </Button>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(formLoginViews);
