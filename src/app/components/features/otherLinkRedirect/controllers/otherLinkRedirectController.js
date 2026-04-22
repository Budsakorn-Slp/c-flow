import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import OtherLinkRedirectView from '../views/otherLinkRedirectView'
import { REQUEST_STATE } from '../../../../redux/types'
import { getLanguage } from 'react-switch-lang'
import { getLinkOtherApp } from '../../../../redux/actions/menu'
import { getLinkOtherAppList } from '../../../../redux/selectors/menu'
class OtherLinkRedirectController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            userId: null
        }
    }
    componentDidMount() {
        this.props.getLinkOtherApp()
    }
    onClickSelectOtherLink = (url) => {
        window.open(url, '_blank')
    }
    render() {
        const { allOtherLink } = this.props
        let isEnglish = getLanguage() === 'en'
        if (allOtherLink !== REQUEST_STATE) {
            return (
                <React.Fragment>
                    <OtherLinkRedirectView allOtherLink={allOtherLink} onClickSelectOtherLink={this.onClickSelectOtherLink} isEnglish={isEnglish} />
                </React.Fragment>
            )
        } else {
            return <React.Fragment></React.Fragment>
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            allOtherLink: getLinkOtherAppList(state)
        }),
        (dispatch) => ({
            getLinkOtherApp() {
                dispatch(getLinkOtherApp())
            }
        })
    ),
    lifecycle({})
)(OtherLinkRedirectController)
