import React from 'react';
import { connect } from 'react-redux';
import { compose } from 'recompose';

class SwitchLanguage extends React.Component {
    render() {
        return (
            <React.Fragment>
                <div className="module switchLanguage">
                    <div className="language-item">
                        <p>TH</p>
                    </div>
                    <div className="language-item select">
                        <p>EN</p>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default compose(
    connect(
        (state, props) => ({
            // hasError: getHasError(state),
            // error: getError(state),
        }),
        (dispatch) => ({
            // clearError() {
            //     dispatch(setError(false))
            // },
        }),
    ),
)(SwitchLanguage);
