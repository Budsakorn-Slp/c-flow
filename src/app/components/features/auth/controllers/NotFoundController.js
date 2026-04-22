import React from 'react';
import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';
import ViewNotFound from '../views/viewNotFound';

class NotFound extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <div>
                <ViewNotFound />
            </div>
        );
    }
}

export default compose(withRouter)(NotFound);
