import React from 'react';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import { Image, Icon } from 'semantic-ui-react';
import { translate, getLanguage, setLanguage } from 'react-switch-lang';
import AuthManager from '../../../business/authManager';
import { getFullName, /* getO365Token,*/ getUserImageCookie } from '../../../../lib';
import GraphService from '../../../services/graph.service';
import MasterMenu from './menuMaster';

class LayoutMaster extends React.Component {
    constructor(props) {
        super(props);

        this.graphService = new GraphService();
        // const token = getO365Token()

        this.state = {
            expand: false,
            // ... this.getUserImage(token)
        };
    }

    onClickCondenser = () => {
        this.setState({ expand: false });
        window.location.replace('/condenser');
    };
    onClickChilledWater = () => {
        this.setState({ expand: false });
        window.location.replace('/chilledwater');
    };
    onClickEvaporator = () => {
        this.setState({ expand: false });
        window.location.replace('/evaporator');
    };

    onClickSettings = () => {
        this.setState({ expand: false });
        window.location.replace('/settings/view');
    };

    onClickExpand = () => {
        this.setState({ expand: !this.state.expand });
    };
    getUserImage = (token) => {
        const t = getUserImageCookie();
        let userImage = null;
        try {
            this.graphService.getUserImage(token).then(
                (data) => {
                    userImage = data;
                },
                (error) => {
                    console.error(error);
                },
            );
            return { userImage, test: t };
        } catch (error) {
            console.log(error);
        }
    };
    switchLang = (lang) => {
        if (lang === 'th') {
            setLanguage('en');
        } else if (lang === 'en') {
            setLanguage('th');
        }
    };
    logout = () => {
        AuthManager.logout(window.location.replace('/login'));
    };
    componentDidMount() {
        // const token = getO365Token()
        // this.graphService.getUserImage(token).then(
        // 	data => {
        // 		const url = URL.createObjectURL(data)
        // 		this.setState({ userImageurl: url })
        // 	},
        // 	error => {
        // 		console.error(error);
        // 	}
        // );
    }

    onClickInfo = () => {
        this.setState({ expand: false });
        window.location.replace('/info');
    };

    onClickSettingsSystem = () => {
        this.setState({ expand: false });
        window.location.replace('/settings');
    };

    onClickRmTag = () => {
        this.setState({ expand: false });
        window.location.replace('/rmtag');
    };

    onClickPdTag = () => {
        this.setState({ expand: false });
        window.location.replace('/pdtag');
    };

    onClickTransfer = () => {
        this.setState({ expand: false });
        window.location.replace('/transfer');
    };

    render() {
        const { Component } = this.props;
        const { expand /*userImageurl*/ } = this.state;

        let lang = getLanguage();

        if (!lang) {
            lang = 'en';
        }

        let userImage = <Image src={'/assets/images/user.png'} />;
        // if (userImageurl) {
        // 	userImage = <Image src={`${userImageurl}`} />
        // }
        // const { location: { pathname } } = this.props
        // let isDrawingActive = false
        // 	, isItemActive = false
        // if (pathname) {
        // 	if (pathname.search("drawing") > -1) {
        // 		isDrawingActive = true
        // 	} else if (pathname.search("item") > -1) {
        // 		isItemActive = true
        // 	}
        // }

        // let isCondenserActive = false
        // let isChilledWaterActive = false
        // let isEvaporatorActive = false
        // switch (pathname) {
        // 	case pathname.search("condenser") > -1:
        // 		isCondenserActive = true
        // 		break;
        // 	case pathname.search("chilledwater") > -1:
        // 		isChilledWaterActive = true
        // 		break; case pathname.search("evaporator") > -1:
        // 		isEvaporatorActive = true
        // 		break;
        // 	default:
        // 		break;
        // }

        return (
            <React.Fragment>
                <div className="module layoutMaster">
                    <div className="boxBody">
                        <div className={`boxHeader mobile ${expand ? 'expand' : ''}`}>
                            <div className="item logo">
                                <Icon name={'bars'} color={'grey'} size={'big'} className="cursorPointer" onClick={this.onClickExpand} />
                                <Image className="cursorPointer" src={'/assets/images/blu.png'} onClick={() => window.location.replace('/')} />
                            </div>
                            {expand && (
                                <div>
                                    <MasterMenu
                                        userImage={userImage}
                                        fullName={getFullName()}
                                        expand={expand}
                                        lang={lang}
                                        onClickTransfer={this.onClickTransfer}
                                        logout={this.logout}
                                        onClickExpand={this.onClickExpand}
                                        onClickInfo={this.onClickInfo}
                                        switchLang={this.switchLang}
                                        // onClickUser={this.onClickUser}
                                        onClickSettingsSystem={this.onClickSettingsSystem}
                                        onClickSettings={this.onClickSettings}
                                        onClickPdTag={this.onClickPdTag}
                                        onClickRmTag={this.onClickRmTag}
                                    />
                                </div>
                            )}
                        </div>
                        <div className={`boxHeader desktop ${expand ? 'expand' : ''}`}>
                            <div className="item logo">
                                <Icon name={'bars'} color={'grey'} size={'big'} className="cursorPointer" onClick={this.onClickExpand} />
                                {expand ? (
                                    <Image className="cursorPointer" src={'/assets/images/bluFull.png'} onClick={() => window.location.replace('/')} />
                                ) : (
                                    <Image className="cursorPointer" src={'/assets/images/blu.png'} onClick={() => window.location.replace('/')} />
                                )}
                            </div>
                            <div>
                                <MasterMenu
                                    userImage={userImage}
                                    fullName={getFullName()}
                                    expand={expand}
                                    lang={lang}
                                    // isDrawingActive={isDrawingActive}
                                    // isItemActive={isItemActive}
                                    logout={this.logout}
                                    onClickExpand={this.onClickExpand}
                                    onClickTransfer={this.onClickTransfer}
                                    onClickInfo={this.onClickInfo}
                                    switchLang={this.switchLang}
                                    // onClickUser={this.onClickUser}
                                    onClickSettingsSystem={this.onClickSettingsSystem}
                                    onClickSettings={this.onClickSettings}
                                    onClickPdTag={this.onClickPdTag}
                                    onClickRmTag={this.onClickRmTag}
                                />
                            </div>
                        </div>

                        <div className="boxContent" onClick={() => this.setState({ expand: false })}>
                            <div className="contentBox">{Component && <Component {...this.props} />}</div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default compose(withRouter, translate)(LayoutMaster);
