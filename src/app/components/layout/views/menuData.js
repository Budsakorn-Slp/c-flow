import React from 'react';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import { translate, getLanguage, setLanguage } from 'react-switch-lang';
import { clearToken, getFullName, getRole } from 'Lib';
import { Menu, Dropdown, Image, Icon } from 'semantic-ui-react';

import AuthManager from '../../../business/authManager';

class MenuData extends React.Component {
    constructor(props) {
        super(props);
        let activeItem = 'login';
        const { location } = props;
        if (location && location.pathname) {
            activeItem = location.pathname.split('/')[1];
        }

        this.state = {
            activeItem: activeItem,
        };
    }

    logout = () => {
        AuthManager.logout(window.location.replace('/login'));
    };

    getMenu = (activeItem) => {
        const { t, history } = this.props;
        const userRole = getRole();
        let menus = [];

        menus.push({
            value: 'login',
            text: t('login.title'),
            isActive: activeItem === 'login',
            isDisabled: activeItem !== 'login',
            onClick: () => {},
        });

        menus.push({
            position: 'right',
            text: `${t('common.hello')} ${getFullName()}.`,
            isActive: activeItem === 'logout',
            isDisabled: activeItem === 'login',
            onClick: () => {
                this.setState({ activeItem: 'logout' });
            },
            subMenu: [
                {
                    text: t('share.logout'),
                    isActive: false,
                    isDisabled: activeItem === 'login',
                    onClick: () => {
                        clearToken();
                        this.setState({ activeItem: 'login' });
                        history.replace(`/`);
                    },
                },
            ],
        });

        return menus;
    };

    switchLang = (lang) => {
        if (lang === 'th') {
            setLanguage('en');
        } else if (lang === 'en') {
            setLanguage('th');
        }
    };

    render() {
        const { activeItem } = this.state;
        const dataMenu = this.getMenu(activeItem);
        let lang = getLanguage();

        if (!lang) {
            lang = 'en';
        }
        return (
            <div className={'menuRightData'}>
                <Menu>
                    {
                        // dataMenu.map((m, i) => {
                        //     const { isActive, isDisabled, subMenu, position } = m
                        //     if (isDisabled) {
                        //         return null
                        //     }
                        //     if (!subMenu || !Array.isArray(subMenu) || subMenu.length == 0)
                        //         return <Menu.Item
                        //             key={i}
                        //             name={m.text}
                        //             active={isActive}
                        //             onClick={m.onClick}
                        //             position={position}
                        //         />
                        //     else {
                        //         return <Menu key={i} className={`${isActive ? "menuActive " : ""}  ${position ? position : ""}`} >
                        //             <Dropdown item text={m.text} position={position}>
                        //                 <Dropdown.Menu>
                        //                     {subMenu.map((s, index) => {
                        //                         const subIsActive = s.isActive
                        //                         return <Dropdown.Item
                        //                             key={index}
                        //                             name={s.text}
                        //                             active={subIsActive}
                        //                             onClick={s.onClick}
                        //                         >{s.text}</Dropdown.Item>
                        //                     })}
                        //                 </Dropdown.Menu>
                        //             </Dropdown>
                        //         </Menu>
                        //     }
                        // })
                    }
                    <Menu.Item active={false}>
                        <div className={`txtFullName`}> {getFullName()} </div>
                        <Image
                            src={'/assets/images/us.png'}
                            onClick={() => (lang === 'en' ? true : this.switchLang(lang))}
                            className={`flagMenu marginLeft10 ${lang === 'en' ? 'active' : ''}`}
                        />
                        <Image
                            src={'/assets/images/th.png'}
                            onClick={() => (lang === 'th' ? true : this.switchLang(lang))}
                            className={`flagMenu marginLeft10 ${lang === 'th' ? 'active' : ''}`}
                        />
                        <div className={`marginLeft10`} onClick={this.logout}>
                            <i className="sign out alternate big icon"></i>
                        </div>
                    </Menu.Item>
                </Menu>
            </div>
        );
    }
}

export default compose(withRouter, translate)(MenuData);
