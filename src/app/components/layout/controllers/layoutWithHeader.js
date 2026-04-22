import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import LoadableComponent from '../../features/share/loadable/LoadableComponent';

const HeaderController = LoadableComponent({
    loader: () => import('../../features/share/menu/header'),
});

class LayoutWithHeader extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { Component } = this.props;
        return (
            <React.Fragment>
                <HeaderController />
                <div className="module layoutWithHeader">{Component && <Component />}</div>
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
)(LayoutWithHeader);
