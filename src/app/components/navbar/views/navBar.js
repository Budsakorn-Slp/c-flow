import React from 'react'
import { withRouter } from 'react-router-dom'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { clearToken, getFullName } from '../../../../lib'
import { Icon } from 'semantic-ui-react'
class navBar extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
        this.fullname = getFullName()
    }
    clickToMain = () => {
        this.props.history.replace('/domain/list')
    }
    logout = () => {
        clearToken()
        this.props.history.replace('/')
    }
    render() {
        const fullname = this.fullname
        return (
            <React.Fragment>
                <div className="wrapperNavBarDomain">
                    <div className="navTextLogo" onClick={this.clickToMain}>
                        <Icon name="globe" />
                        <p>CIG HUB</p>
                    </div>
                    <div className="action">
                        <Icon name="user" />
                        <p>{fullname}</p>
                        <div>
                            <Icon circular size="large" name="log out" onClick={this.logout} />
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    connect(
        (state, props) => ({}),
        (dispatch, { history }) => ({})
    ),
    lifecycle({})
)(navBar)
