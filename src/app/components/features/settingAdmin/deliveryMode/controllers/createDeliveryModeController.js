import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormDeliveryMode from '../views/viewFormDeliveryMode'
import HeaderForm from '../../component/headerForm'
import { createDeliveryMode } from '../../../../../redux/actions/masterData/deliveryModeAPI'

class CreateDeliveryModeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/deliveryMode`)
    }

    submitData = (body) => {
        this.props.createDeliveryMode(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/deliveryMode/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormDeliveryMode
                    title={t('common.create') + ' ' + t('menu.deliveryMode')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
                />
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (
            dispatch,
            {
                history,
                match: {
                    params: { id }
                }
            }
        ) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },

            createDeliveryMode(body, action) {
                dispatch(createDeliveryMode(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateDeliveryModeController)
