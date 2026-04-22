import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { Button, Menu } from 'semantic-ui-react';
import { imagePageLogin } from '../../features/config';
import { translate } from 'react-switch-lang';

class LayoutWithSidebar extends React.Component {
    mapItemMenu = () => {
        const { match, t } = this.props;
        let mapMenu = [],
            mapPath = '';
        if (match && match.path) {
            mapPath = match.path;
        }
        mapMenu.push(
            <Menu.Item key={0} active={mapPath === '/user/list'} onClick={() => this.props.history.push('/user/list')}>
                User
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={1} active={mapPath === '/department/list'} onClick={() => this.props.history.push('/department/list')}>
                Department
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={2} active={mapPath === '/role/list'} onClick={() => this.props.history.push('/role/list')}>
                {t('role.role')}
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={3} active={mapPath === '/trainingtype/list'} onClick={() => this.props.history.push('/trainingtype/list')}>
                {t('trainingType.trainingType')}
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={4} active={mapPath === '/holiday/list'} onClick={() => this.props.history.push('/holiday/list')}>
                {t('holiday.holiday')}
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={5} active={mapPath === '/brand/list'} onClick={() => this.props.history.push('/brand/list')}>
                {t('brand.brand')}
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={6} active={mapPath === '/branch/list'} onClick={() => this.props.history.push('/branch/list')}>
                {t('branch.branch')}
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={7} active={mapPath === '/room/list'} onClick={() => this.props.history.push('/room/list')}>
                {t('room.room')}
            </Menu.Item>,
        );
        mapMenu.push(
            <Menu.Item key={8} active={mapPath === '/setting/view'} onClick={() => this.props.history.push('/setting/view')}>
                {t('setting.setting')}
            </Menu.Item>,
        );

        // for (let index = 7; index < 100; index++) {
        //    mapMenu.push(
        //       <Menu.Item
        //          key={index}
        //       >
        //          Menu => {index}
        //       </Menu.Item>
        //    )
        // }

        return mapMenu;
    };

    render() {
        const { Component } = this.props;
        const language = 'en';
        return (
            <React.Fragment>
                <div className="module layoutWithSidebar">
                    <div className="sidebarBox">
                        <div className="headerBox">
                            <div className="imageBox">
                                <img src={imagePageLogin} alt="" />
                                {/* <picture>
									<img src={imagePageLogin} alt='' />
								</picture> */}
                            </div>

                            <div className="text">
                                <p>MANAGEMENT BOOKING SYSTEM TRAINING & MEETING ROOM</p>
                            </div>
                        </div>
                        <div className="menuBox" id="sidebarScroll">
                            <Menu vertical className="menuSidebar">
                                {this.mapItemMenu()}
                            </Menu>
                            {/* <List animated verticalAlign='middle'>
                        {this.mapItemMenu()}
                     </List> */}
                        </div>
                        <div className="actionBox">
                            <div className="userBox">
                                <p>WELCOME SOMSRI JAIDEE</p>
                                <p>ROLE: SUPER ADMIN</p>
                            </div>
                            <div className="btnBox">
                                <Button className="btn delete">Logout</Button>
                            </div>
                        </div>
                    </div>
                    <div className="bodyBox">
                        {Component && (
                            <React.Fragment>
                                {/* <Container> */}
                                <Component {...this.props} />
                                {/* </Container> */}
                            </React.Fragment>
                        )}
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default compose(
    withRouter,
    connect(
        (state, props) => ({}),
        (dispatch, { history }) => ({}),
    ),
    lifecycle({
        componentDidMount() {
            let vh = window.innerHeight * 0.01;
            // Then we set the value in the --vh custom property to the root of the document
            document.documentElement.style.setProperty('--vh', `${vh}px`);

            window.addEventListener('resize', () => {
                // We execute the same script as before
                let vh = window.innerHeight * 0.01;
                document.documentElement.style.setProperty('--vh', `${vh}px`);
            });
        },
        componentWillUnmount() {
            window.removeEventListener('resize', () => {
                let vh = window.innerHeight * 0.01;
                document.documentElement.style.setProperty('--vh', `${vh}px`);
            });
        },
    }),
)(translate(LayoutWithSidebar));
