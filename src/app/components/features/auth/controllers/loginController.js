import React from 'react';
import LoginForm from '../views/loginForm';
import AuthService from '../../../../services/auth.service';
import GraphService from '../../../../services/graph.service';
import AuthManager from '../../../../business/authManager';
import VerifyService from '../../../../services/loginAPI';

class LoginController extends React.Component {
    constructor() {
        super();
        this.authService = new AuthService();
        this.graphService = new GraphService();
        this.VerifyService = new VerifyService();
        this.state = {
            user: null,
            userInfo: null,
            apiCallFailed: false,
            loginFailed: false,
            userImage: null,
            isLoad: false,
        };
    }

    callAPI = () => {
        this.setState({ apiCallFailed: false });
        this.authService.getToken().then(
            (token) => {
                console.log('token', token);
                this.graphService.getUserInfo(token).then(
                    (data) => {
                        this.setState({
                            userInfo: data,
                        });

                        let body = {
                            displayName: data.displayName,
                            givenName: data.givenName,
                            id: data.id,
                            email: data.mail,
                            surname: data.surname,
                            userPrincipalName: data.userPrincipalName,
                        };

                        this.VerifyService.verifyO365(body).then((tokenData) => {
                            const { result, data } = tokenData;
                            if (result) {
                                // console.log("data", data)

                                AuthManager.setCookie(data.data);
                                AuthManager.setO365TokenCookie(token);
                                this.graphService.getUserImage(token).then(
                                    (userBlob) => {
                                        AuthManager.setUserImageCookie(userBlob);
                                    },
                                    (error) => {
                                        console.error(error);
                                        this.setState({
                                            apiCallFailed: true,
                                            isLoad: false,
                                        });
                                    },
                                    window.location.replace('/'),
                                );
                            }
                        });
                    },
                    (error) => {
                        console.error(error);
                        this.setState({
                            apiCallFailed: true,
                            isLoad: false,
                        });
                    },
                );

                // this.graphService.getUserImage(token).then(
                //    data => {
                //       this.setState({
                //          userImage: data
                //       });
                //    },
                //    error => {
                //       console.error(error);
                //       this.setState({
                //          apiCallFailed: true
                //       });
                //    }
                // );
            },
            (error) => {
                console.error(error);
                this.setState({
                    apiCallFailed: true,
                });
            },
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
                                user: user,
                            },
                            this.callAPI,
                        );
                    } else {
                        this.setState({
                            loginFailed: true,
                            isLoad: false,
                        });
                    }
                },
                () => {
                    this.setState({
                        loginFailed: true,
                        isLoad: false,
                    });
                },
            );
        } catch (error) {
            console.error(error);
        }
    };

    logout = () => {
        this.authService.logout();
    };

    render() {
        return (
            <React.Fragment>
                <div className="module login">
                    <LoginForm
                        login={this.login}
                        logout={this.logout}
                        isLoad={this.state.isLoad}
                        user={this.state.user}
                        userInfo={this.state.userInfo}
                        loginFailed={this.state.loginFailed}
                        apiCallFailed={this.state.apiCallFailed}
                        userImage={this.state.userImage}
                    />
                </div>
            </React.Fragment>
        );
    }
}

export default LoginController;
