import React from 'react';
import { translate } from 'react-switch-lang';
import FormTest from '../../share/formDocument/inputForm'

class formLoginViews extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: '',
        };
    }

    render() {
        return (
            <React.Fragment>
                <div>import components</div>
                <FormTest/>
            </React.Fragment>
        );
    }
}
export default translate(formLoginViews);
