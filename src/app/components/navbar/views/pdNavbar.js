import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import AuthService from '../../../services/auth.service';
import dayjs from 'dayjs';
import { getAllCookiesDisplay, getDisplayName, getO365Token, getToken, getDeviceInfoCookie, clearToken } from '../../../../lib';
import { Grid, Image, Icon, Input, Radio, Button } from 'semantic-ui-react';
class navBarPD extends React.Component {
    constructor(props) {
        super(props);
        this.authService = new AuthService();
        this.state = {
            timer: '',
            searchText: '',
            isPrinted: false,
        };
        this.checkActive = props.match.path == '/pdOnGoingJob' ? false : true;
        this.checkActivePD = props.match.path == '/pdList' ? true : false;
        this.checkToken = getToken();
        this.display = getAllCookiesDisplay();
        this.getDeviceInfo = getDeviceInfoCookie();
    }

    //   redirect = () => {
    //     window.location.replace("/display");
    //   };
    componentDidMount() {
        this.handleTimer();
    }
    handleTimer = () => {
        setInterval(() => {
            let time = dayjs().format('DD/MM/YYYY hh:mm:ss');
            this.setState({ timer: time });
        }, 1000);
    };
    goToHome = () => {
        this.props.history.replace('/pdList');
    };
    onClickGoto = () => {
        this.props.history.replace('/listDevice');
    };
    onClickGotoAx = () => {
        this.props.history.replace('/pdListAx');
    };
    logout = () => {
        clearToken();
        if (this.checkActive) {
            this.props.history.replace('/login');
        } else {
            this.props.history.replace('/deviceLogin');
        }
    };
    searchPD = (e) => {
        const { name, value } = e.target;
        this.setState({ [name]: value });
    };
    handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            this.props.searchText(this.state.searchText, this.state.isPrinted);
        }
    };
    onChangePrintedRadio = () => {
        this.setState({ isPrinted: !this.state.isPrinted });
        this.state.isPrinted = !this.state.isPrinted;
        this.props.searchText(this.state.searchText, this.state.isPrinted);
    };
    clearvalueSearch = () => {
        this.setState({ searchText: '' });
        this.state.searchText = '';
        this.props.searchText(this.state.searchText, this.state.isPrinted);
    };
    render() {
        const { Component } = this.props;
        const { timer, searchText, isPrinted } = this.state;
        const checkActive = this.checkActive;
        const checkActivePD = this.checkActivePD;
        const getDeviceInfo = this.getDeviceInfo;
        const display = this.display;
        return (
            <React.Fragment>
                <Grid className="wrapperNavPD">
                    <Grid.Row columns={2}>
                        <Grid.Column>
                            
                            <div className="NavIcon">
                                <Icon color="orange" size="large" name="chart pie" />
                                <h1>PRODLine</h1>
                                {checkActivePD ? (
                                    <div className="searchbar">
                                        <Input
                                            icon="search"
                                            iconPosition="left"
                                            placeholder="ค้นหาเลขที่ PD"
                                            onChange={this.searchPD}
                                            name={'searchText'}
                                            value={searchText}
                                            onKeyPress={this.handleKeyPress}
                                        />
                                        <Button
                                            color="orange"
                                            style={{ marginLeft: '4px', width: '100px' }}
                                            size="small"
                                            icon="times"
                                            content="Clear"
                                            onClick={this.clearvalueSearch}
                                        ></Button>
                                        <Radio
                                            name={'isPrinted'}
                                            toggle
                                            label="Not Printed"
                                            className="radioTogglePrint"
                                            value={isPrinted}
                                            onChange={this.onChangePrintedRadio}
                                        />
                                    </div>
                                ) : null}
                            </div>
                        </Grid.Column>
                        <Grid.Column>
                            {checkActive ? (
                                <div className="navBarRight">
                                    <div className="avartarImage">
                                        <Image
                                            size="mini"
                                            style={{ marginRight: '8px' }}
                                            src="https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg?w=2000"
                                            avatar
                                        />
                                        <span>
                                            <div>{display.fullname}</div>
                                            {/* <div>65116</div> */}
                                        </span>
                                    </div>
                                    <div>
                                        <Icon circular inverted color="orange" size="large" name="home" onClick={this.goToHome} />
                                    </div>
                                    <div>
                                        <Icon circular inverted color="orange" size="large" name="microsoft" onClick={this.onClickGotoAx} />
                                    </div>
                                    <div>
                                        <Icon circular inverted color="orange" size="large" name="setting" onClick={this.onClickGoto} />
                                    </div>
                                    <div>
                                        <Icon circular size="large" color="orange" name="log out" onClick={this.logout} />
                                    </div>
                                </div>
                            ) : (
                                <div className="navBarRight">
                                    <div className="deviceName" style={{ marginRight: '3rem' }}>
                                        {timer}
                                    </div>
                                    <div className="avartarImage">
                                        <Icon size="large" color="orange" name="computer" />
                                        <span>
                                            <div className="deviceName">{getDeviceInfo.DEVICE_NAME}</div>
                                        </span>
                                    </div>
                                    <div>
                                        <Icon circular size="large" color="orange" name="log out" onClick={this.logout} />
                                    </div>
                                </div>
                            )}
                        </Grid.Column>
                    </Grid.Row>
                    <hr></hr>
                </Grid>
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
    lifecycle({}),
)(navBarPD);
