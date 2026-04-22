import React from 'react';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import 'react-toastify/dist/ReactToastify.css';
import NavPD from '../views/pdNavbarAx';

class PDNavController extends React.Component {
    constructor(props) {
        super(props);
    }
    searchText = (text, isNotPrinted) => {
        this.props.onSearchPD(text, isNotPrinted);
    };
    render() {
        return (
            <React.Fragment>
                <NavPD searchText={this.searchText} />
            </React.Fragment>
        );
    }
}
export default compose(withRouter, translate, connect(), lifecycle({}))(PDNavController);
