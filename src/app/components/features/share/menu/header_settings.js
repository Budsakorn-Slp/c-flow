import React from 'react';
import React from 'react';
import { Menu, Responsive, Icon, Dropdown, Popup, Button } from 'semantic-ui-react';
import { image_header } from '../../config';

const Trigger = (
    <span className="imageMenuMobile">
        <Icon name="bars" bordered inverted />
    </span>
);

class HeaderMenu extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            activeItem: 'home',
        };
    }

    handleItemClick = (e, { name }) => this.setState({ activeItem: name });

    getMenu = () => {
        return [
            {
                value: 'booking',
                text: 'Booking',
                subMenu: [],
            },
        ];
    };

    mapMenuDesktop = (dataMenu, activeItem) => {
        return (
            <Menu.Menu position="right" className="menuRight">
                {dataMenu.map((m, i) => {
                    return (
                        <Menu.Item className="menu-item text" name="schedule" active={activeItem === 'schedule'} onClick={this.handleItemClick}>
                            <p>{m.text}</p>
                        </Menu.Item>
                    );
                })}
            </Menu.Menu>
        );
    };

    mapMenuMobile = (dataMenu, activeItem) => {
        const { text, subMenu } = dataMenu;
        if (Array.isArray(subMenu) && subMenu.length > 0) {
            return (
                <Dropdown item text={text} className="itemDropdownMenu">
                    <Dropdown.Menu className="subMenuDropdown">{subMenu.map((m, i) => this.mapMenuMobile(m, activeItem))}</Dropdown.Menu>
                </Dropdown>
            );
        } else {
            return <Dropdown.Item className="itemMenuDropdown">{text}</Dropdown.Item>;
        }
    };

    popupUser = () => {
        return (
            <div className="module popupUser">
                <div className="userContent">
                    <div className="contentImage">
                        <img src={''} alt="" />
                    </div>
                    <div className="contentDetail">
                        <div className="detailUser">
                            <p className="name">Mr test</p>
                            <p className="email">mr.test@test.com</p>
                        </div>
                    </div>
                </div>
                <div className="userAction">
                    <Button className="btn submit">Logout</Button>
                </div>
            </div>
        );
    };

    render() {
        const { activeItem } = this.state;
        const dataMenu = this.getMenu();
        return (
            <React.Fragment>
                <Menu size="huge" secondary inverted className="module header">
                    <Menu.Item className="menu-item logo">
                        <div className="logo-box">
                            <img src={image_header} alt="" />
                        </div>
                    </Menu.Item>

                    <Responsive {...Responsive.onlyTablet} className="menuBoxDesktop">
                        {this.mapMenuDesktop(dataMenu, activeItem)}
                    </Responsive>

                    <Responsive {...Responsive.onlyComputer} className="menuBoxDesktop">
                        {this.mapMenuDesktop(dataMenu, activeItem)}
                    </Responsive>

                    <Responsive {...Responsive.onlyMobile} className="menuBoxMobile">
                        <Menu.Menu position="right" className="menuRight">
                            <Dropdown item trigger={Trigger} className="menuMobile">
                                <Dropdown.Menu>{dataMenu.map((m, i) => this.mapMenuMobile(m, activeItem))}</Dropdown.Menu>
                            </Dropdown>
                        </Menu.Menu>
                    </Responsive>

                    <Menu.Item className="menu-item logoUser">
                        <Popup
                            trigger={
                                <div className="userImage">
                                    <img src={''} alt="" />
                                </div>
                            }
                            content={this.popupUser()}
                            position="bottom right"
                            basic
                            pinned
                            on="click"
                        />
                    </Menu.Item>
                </Menu>
            </React.Fragment>
        );
    }
}

export default HeaderMenu;
