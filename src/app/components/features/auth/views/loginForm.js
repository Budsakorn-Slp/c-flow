import React from 'react';
import { Button, Grid, Image } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class LoginForm extends React.Component {
    render() {
        let templates = [];
        const { t, loginFailed, apiCallFailed } = this.props;

        templates.push(<Button className="btnLogin" circular onClick={this.props.login} icon="arrow right" />);

        if (loginFailed) {
            templates.push(<strong key="loginFailed">{t('login.loginFail')}</strong>);
        }
        if (apiCallFailed) {
            templates.push(<strong key="apiCallFailed">{t('login.getUserInfoFail')}</strong>);
        }

        return (
            <React.Fragment>
                {!this.props.isLoad && (
                    <Grid>
                        <Grid.Row>
                            <Grid.Column width={16} className="logoImage">
                                <Image src={'/assets/images/bluFull.png'} />
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                            <Grid.Column width={16} className="loginButton">
                                {templates.map((t, i) => {
                                    return <React.Fragment key={i}>{t}</React.Fragment>;
                                })}
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                )}
            </React.Fragment>
        );
    }
}

export default translate(LoginForm);
