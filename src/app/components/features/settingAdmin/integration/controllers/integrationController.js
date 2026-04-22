import React from 'react'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { REQUEST_STATE } from '../../../../../redux/types'
import { getIntegration } from '../../../../../redux/selectors/masterData/integration'
import ViewIntegration from '../views/viewIntegration'
import { loadIntegrationInfo, checkConnectAX, checkConnectO365, updateIntegrationInfo } from '../../../../../redux/actions/masterData/integrtionAPI'

class IntegrationController extends React.Component {
    constructor(props) {
        super(props)
        const { t } = this.props
        this.state = {
            title: t('menu.integration')
        }
    }

    onChangeTitle = (titleName) => {
        this.setState({ title: titleName })
    }

    render() {
        const { title } = this.state
        const { integration } = this.props
        console.log('integration', integration)
        if (integration === REQUEST_STATE) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <ViewIntegration
                        isView={true}
                        title={title}
                        datas={integration}
                        onChangeTitle={this.onChangeTitle}
                        {...this.props}
                    />
                </React.Fragment>
            )
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            integration: getIntegration(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadIntegrationInfo(action) {
                dispatch(loadIntegrationInfo(action))
            },
            updateIntegrationInfo(body, action) {
                dispatch(updateIntegrationInfo(body, action))
            },
            checkConnectO365(action) {
                dispatch(checkConnectO365(action))
            },
            checkConnectAX(action) {
                dispatch(checkConnectAX(action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadIntegrationInfo()
        }
    })
)(IntegrationController)
