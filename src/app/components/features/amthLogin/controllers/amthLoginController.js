import React from 'react';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import AuthService from '../../../../services/auth.service';
import GraphService from '../../../../services/graph.service';
import VerifyService from '../../../../services/loginAPI';
import { decodeBase64, encodeBase64 } from '../../../../share/constant';
import { Image, Icon } from 'semantic-ui-react';

class AmthLoginController extends React.Component {
    constructor(props) {
        super(props);
        this.authService = new AuthService();
        this.graphService = new GraphService();
        this.VerifyService = new VerifyService();
        const {
            match: { params }
        } = props;
        const redirectUrl = params && params.redirectUrl ? params.redirectUrl : false;
        const locationRedirect = window.localStorage.getItem("REDIRECT_URL")
        // 

        this.state = {
            isRun: false,
            redirectUrl: redirectUrl,
            locationRedirect: locationRedirect,
            remainRedirectText: 3
        };
    }

    callAPI = () => {
        const { redirectUrl, locationRedirect } = this.state;
        console.log("locationRedirect", locationRedirect)
        console.log("redirectUrl", redirectUrl)
        let remainRedirectText = this.state.remainRedirectText;
        let redirectUrlDecode = decodeBase64(locationRedirect)
        this.setState({ apiCallFailed: false });

        this.authService.getToken().then(
            (token) => {
                console.log('token', token);
                this.graphService.getUserInfo(token).then(
                    (data) => {
                        this.setState({
                            userInfo: data
                        });

                        let body = {
                            // displayName: data.displayName,
                            // givenName: data.givenName,
                            id: data.id,
                            email: data.mail,
                            domainName: redirectUrlDecode
                            // surname: data.surname,
                            // userPrincipalName: data.userPrincipalName
                        };

                        this.VerifyService.bypassO365(body).then((tokenData) => {
                            const { result, data } = tokenData;
                            if (result) {
                                console.log('data', data);
                                const decodeUrl = redirectUrlDecode;
                                const token = data && data.token ? data.token : false;
                                if (decodeUrl && token) {
                                    this.setState({ isSuccessAuthen: true });
                                    window.location.replace(`${decodeUrl}/${token}`)
                                    const url = `${decodeUrl}/${token}`;
                                    setInterval(() => {
                                        remainRedirectText = remainRedirectText - 1;

                                        if (remainRedirectText === 0) {
                                            window.open(url);
                                        }

                                        remainRedirectText >= 0 && this.setState({ remainRedirectText: remainRedirectText });
                                    }, 1000);
                                }
                            } else {
                                this.setState({ isFailedAuthen: true });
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

    test = () => {
    }

    login = () => {
        this.setState({ isRun: true, loginFailed: false, isLoad: true });
        try {
            this.authService.loginAmth().then(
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

    render() {
        const { } = this.props;
        const { isRun, redirectUrl, remainRedirectText, isSuccessAuthen, isFailedAuthen } = this.state;

        console.log(this.state);
        let data = window.localStorage.getItem("REDIRECT_URL")
        console.log("data", data);
        // console.log("data", decodeBase64(data));

        if (redirectUrl) {
            console.log("getItem", data)
            if (!data) {
                window.localStorage.removeItem("REDIRECT_URL")
                window.localStorage.setItem("REDIRECT_URL", redirectUrl)
            }
            // if (redirectUrl && isRun === false && data) {
            //     window.location.replace(REDIRECT_O365_URI_2)
            // }
        }

        if (!redirectUrl && data && isRun === false) {
            this.login();
        }
        return (
            <React.Fragment>
                {/* สามารถ comment พวกเงื่อนไข && และจัดรูปแบบได้เลยนะ ค่อยเปิดกลับเหมือนเดิม */}
                <div className="containerAmthPage">
                    {/* {(!data || !redirectUrl) && (
                        <div className="wrapperContent">
                            <div className="wrapperImg">
                                <Image className="brinkImage" src={LogoModalError} />
                            </div>
                            <div className="content">
                                <p>Sorry, please check config.</p>
                                <p>{`System require redirect url.`}</p>
                            </div>
                        </div>
                    )} */}
                    {isSuccessAuthen && (
                        <div className="wrapperContent">
                            <div className="content ">
                                <Icon name="chevron circle left backIcon" />
                                <p>Back to redirect url in {remainRedirectText}</p>
                            </div>
                        </div>
                    )}
                    {isFailedAuthen && (
                        <div className="wrapperContent">
                            <div className="content ">
                                <p>{`The redirect url '${redirectUrl ? decodeBase64(redirectUrl) : ''
                                    }' not allow on system. Please contact admin CIG Hub System to use to single sign on system.`}</p>
                            </div>
                        </div>
                    )}
                </div>
                {/* <div className=''>
                    {
                        !redirectUrl &&
                        <div>
                            <Image src={LogoModalError} />
                            <p>Sorry, please check config.</p>
                            <p>{`System require redirect url.`}</p>
                        </div>
                    }
                    {
                        isSuccessAuthen &&
                        <div>
                            <p>Back to redirect url in {remainRedirectText}</p>
                        </div>
                    }
                    {
                        isFailedAuthen &&
                        <div>
                            <p>{`The redirect url '${redirectUrl ? decodeBase64(redirectUrl) : ""}' not allow on system. Please contact admin CIG Hub System to use to single sign on system.`}</p>
                        </div>
                    }
                </div> */}
            </React.Fragment>
        );
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (
            dispatch,
            {
                history,
                match: {
                    params: { drawingId }
                }
            }
        ) => ({})
    ),
    lifecycle({
        componentDidMount() { }
    })
)(AmthLoginController);
