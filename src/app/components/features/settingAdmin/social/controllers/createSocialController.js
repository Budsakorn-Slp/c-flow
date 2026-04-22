import React from 'react'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'
import { compose, lifecycle } from 'recompose'
import 'react-toastify/dist/ReactToastify.css'
import { translate } from 'react-switch-lang'
import ViewFormSocial from '../views/viewFormSocial'
import { createSocialAdmin } from '../../../../../redux/actions/social'
import HeaderForm from '../../component/headerForm'
class CreateSocialController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/social`)
    }

    submitData = (body) => {
        this.props.createSocialAdmin(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/social/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props
        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormSocial
                    title={t('common.create') + ' ' + t('menu.social')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
                />    </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({
            createSocialAdmin(body, action) {
                dispatch(createSocialAdmin(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateSocialController)
