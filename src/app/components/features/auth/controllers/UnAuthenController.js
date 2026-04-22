import React from 'react';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import ViewUnAuthen from '../views/viewUnAuthen';

class NotFound extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <div>
                <ViewUnAuthen />
            </div>
        );
    }
}

export default compose(withRouter)(NotFound);
