import React from 'react';
import { translate } from 'react-switch-lang';
import FormLogin from '../views/pdLoginViews';
import AuthService from '../../../../services/auth.service';
import GraphService from '../../../../services/graph.service';
import AuthManager from '../../../../business/authManager';
import VerifyService from '../../../../services/loginAPI';
import { getUrlIncoming } from '../../../../../lib';

class pdLoginControllor extends React.Component {
    constructor(props) {
        super(props);
        this.authService = new AuthService();
        this.graphService = new GraphService();
        this.VerifyService = new VerifyService();
        this.state = {
            user: null,
            userInfo: null,
            apiCallFailed: false,
            apiCallLocalFailed: false,
            loginFailed: false,
            userImage: null,
            isLoad: false,
            urlIncoming: getUrlIncoming()
        };
    }

    submitData = (email, password) => {};
    callVerifyAPI = (username, password) => {
        const { urlIncoming } = this.state;
        let body = {
            username: username,
            password: password
        };
        this.setState({ apiCallLocalFailed: false });
        this.VerifyService.verifyO365(body).then((tokenData) => {
            const { result, data } = tokenData;
            if (result && data) {
                if (data.data) {
                    AuthManager.setCookie(data.data);
                } else {
                    AuthManager.setCookie(data);
                }
                urlIncoming ? window.location.replace(urlIncoming) : window.location.replace('/');
            } else {
                // console.log("verifyData", tokenData)

                this.setState({
                    apiCallLocalFailed: true,
                    isLoad: false
                });
            }
        });
    };
    callAPI = () => {
        const { urlIncoming } = this.state;
        this.setState({ apiCallFailed: false });
        this.authService.getToken().then(
            (token) => {
                this.graphService.getUserInfo(token).then(
                    (data) => {
                        this.setState({
                            userInfo: data
                        });

                        let body = {
                            displayName: data.displayName,
                            givenName: data.givenName,
                            id: data.id,
                            email: data.mail,
                            surname: data.surname,
                            userPrincipalName: data.userPrincipalName
                        };

                        this.VerifyService.verifyO365(body).then((tokenData) => {
                            const { result, data } = tokenData;
                            if (result) {
                                // AuthManager.setCookie(data.data)
                                if (data.data) {
                                    AuthManager.setCookie(data.data);
                                } else {
                                    AuthManager.setCookie(data);
                                }
                                AuthManager.setO365TokenCookie(token);
                                // urlIncoming
                                //   ? window.location.replace(urlIncoming)
                                //   : window.location.replace("/")
                                window.location.replace('/pdList');
                            }
                        });
                    },
                    (error) => {
                        console.error(error);
                        this.setState({
                            apiCallFailed: true,
                            isLoad: false
                        });
                    }
                );
            },
            (error) => {
                console.error(error);
                this.setState({
                    apiCallFailed: true
                });
            }
        );
    };
    login = () => {
        this.setState({ loginFailed: false, isLoad: true });
        try {
            this.authService.login().then(
                (user) => {
                    if (user) {
                        this.setState(
                            {
                                user: user
                            },
                            this.callAPI
                        );
                    } else {
                        this.setState({
                            loginFailed: true,
                            isLoad: false
                        });
                    }
                },
                () => {
                    this.setState({
                        loginFailed: true,
                        isLoad: false
                    });
                }
            );
        } catch (error) {
            console.error(error);
        }
    };

    logout = () => {
        this.authService.logout();
    };
    render() {
        // console.log("what", this.state);
        return <FormLogin submitData={this.submitData} callVerifyAPI={this.callVerifyAPI} login={this.login}></FormLogin>;
    }
}
export default translate(pdLoginControllor);
