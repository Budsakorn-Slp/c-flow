import React from 'react'
import { connect } from 'react-redux'
import { compose, lifecycle } from 'recompose'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { callGetSocialById, updateSocial } from '../../../../../redux/actions/social'
import { getSocialByID } from '../../../../../redux/selectors/social'
import ViewFormSocial from '../views/viewFormSocial'
import { REQUEST_STATE } from '../../../../../redux/types'

class UpdateSocialController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/social/view/${id}`)
    }

    updateFn = (body) => {
        this.props.updateSocial(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/social/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/social`)
    }

    render() {
        const { t, socialById } = this.props
        if (socialById === REQUEST_STATE) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <ViewFormSocial
                        title={t('common.update') + ' ' + t('menu.social')}
                        data={socialById}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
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
            socialById: getSocialByID(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            callGetSocialById(action) {
                dispatch(callGetSocialById(id, action))
            },
            updateSocial(body, action) {
                dispatch(updateSocial(id, body, action))
            },
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.callGetSocialById()
        }
    })
)(UpdateSocialController)
