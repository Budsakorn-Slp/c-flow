import React from 'react'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import 'react-toastify/dist/ReactToastify.css'
import NavBar from '../views/navBar'

class navController extends React.Component {
    // eslint-disable-next-line no-useless-constructor
    constructor(props) {
        super(props)
    }
    render() {
        return (
            <React.Fragment>
                <NavBar />
            </React.Fragment>
        )
    }
}
export default compose(withRouter, translate, connect(), lifecycle({}))(navController)
