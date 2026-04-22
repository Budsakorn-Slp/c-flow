import React from 'react';
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import AllCompViews from '../views/allCompViews';
class AllCompController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
        };
    }

    render() {
        return (
            <React.Fragment>
                <div className="px-4 !bg-gray-100 !py-8 min-h-screen">
                    <div>
                       <AllCompViews/>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({})
    ),
    lifecycle({
        componentDidMount() {
        }
    })
)(AllCompController);
