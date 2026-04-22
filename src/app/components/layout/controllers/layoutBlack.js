import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { getAllCookiesDisplay } from '../../../../lib';
import { decodeBase64 } from '../../../share/constant';

class LayoutBlank extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { Component } = this.props;
        const cookies = getAllCookiesDisplay();
        // const cookiesUserLogin = cookies && cookies.fullname && cookies.emp_id

        return (
            <React.Fragment>
                <div className="module layoutDisplay">
                    <div className="headerSection">
                        {/* <DateTimeRealTime mode={"all"} /> */}
                        <p className="headerText">{cookies && `${cookies.stationName ? decodeBase64(cookies.stationName) : ''}`} </p>
                    </div>
                    <div className="contentSection">{Component && <Component />}</div>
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
)(LayoutBlank);
