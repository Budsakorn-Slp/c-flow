import * as Msal from 'msal';
import { CLIENT_ID, REDIRECT_O365_URI } from 'Lib';
export default class AuthService {
    constructor() {
        let PROD_REDIRECT_URI = REDIRECT_O365_URI;
        let redirectUri = window.location.origin;
        let redirectUri2 = "";// window.location.origin;
        if (window.location.hostname !== '127.0.0.1') {
            redirectUri = PROD_REDIRECT_URI;
        }
        this.applicationConfig = {
            clientID: CLIENT_ID,
            graphScopes: ['user.read'],
        };
        this.app = new Msal.UserAgentApplication(
            this.applicationConfig.clientID,
            '',
            () => {
                // callback for login redirect
            },
            {
                redirectUri,
            },
        );
        this.appAmth = new Msal.UserAgentApplication(
            this.applicationConfig.clientID,
            '',
            () => {
                // callback for login redirect
            },
            {
                redirectUri2,
            },
        );
    }

    login = () => {
        try {
            return this.app.loginPopup(this.applicationConfig.graphScopes).then(
                (idToken) => {
                    const user = this.app.getUser();

                    if (user) {
                        return user;
                    } else {
                        return null;
                    }
                },
                () => {
                    return null;
                },
            );
        } catch (error) {
            console.error('error', error);
            return null;
        }
    };

    loginAmth = () => {
        try {
            return this.appAmth.loginPopup(this.applicationConfig.graphScopes).then(
                (idToken) => {
                    const user = this.app.getUser();

                    if (user) {
                        return user;
                    } else {
                        return null;
                    }
                },
                () => {
                    return null;
                },
            );
        } catch (error) {
            console.error('error', error);
            return null;
        }
    };

    logout = () => {
        this.app.logout();
    };

    getToken = () => {
        return this.appAmth.acquireTokenSilent(this.applicationConfig.graphScopes).then(
            (accessToken) => {
                return accessToken;
            },
            (error) => {
                return this.appAmth.acquireTokenPopup(this.applicationConfig.graphScopes).then(
                    (accessToken) => {
                        return accessToken;
                    },
                    (err) => {
                        console.error(err);
                    },
                );
            },
        );
    };

    refreshToken = (token) => {
        try {
            // const renewIdTokenRequest = {
            // 	scopes: CLIENT_ID,
            // 	token: token
            // };
            // this.app.acquireTokenSilent(renewIdTokenRequest).then(response => {
            // 	// send response.idToken to the backend
            // 	console.log(response)
            // }).catch(error => {
            // 	// if it is an InteractionRequired error, send the same request in an acquireToken call
            // 	if (error instanceof InteractionRequiredAuthError) {
            // 		this.app.acquireTokenRedirect(renewIdTokenRequest);
            // 	}
            // });
        } catch (error) {
            console.log(error);
        }
    };
}
