import React from 'react';
import { translate } from 'react-switch-lang';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import FormLogin from '../views/pdLoginDevice';
import { authPDDevice } from '../../../../redux/actions/actionAuth';

class pdLoginDeviceControllor extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    submitData = (name) => {
        this.props.authPDDevice(name, this.onAuthenSuccess);
    };
    onAuthenSuccess = (returnResult) => {
        // window.location.replace('/pdOnGoingJob')
        const { data, result } = returnResult;
        if (result && data) {
            window.location.replace('/pdOnGoingJob');
        }
    };

    logout = () => {
        this.authService.logout();
    };
    render() {
        // console.log("what", this.state);
        return <FormLogin submitData={this.submitData}></FormLogin>;
    }
}

export default compose(
    withRouter,
    connect(
        (state, props) => ({}),
        (dispatch) => ({
            authPDDevice(name, action) {
                dispatch(authPDDevice(name, action));
            }
        })
    )
)(pdLoginDeviceControllor);
