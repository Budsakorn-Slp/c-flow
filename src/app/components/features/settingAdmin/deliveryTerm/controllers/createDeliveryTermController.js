import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormDeliveryTerm from '../views/viewFormDeliveryTerm'
import HeaderForm from '../../component/headerForm'
import { createDeliveryTerm } from '../../../../../redux/actions/masterData/deliveryTermAPI'

class CreateDeliveryTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/deliveryTerm`)
    }

    submitData = (body) => {
        this.props.createDeliveryTerm(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/deliveryTerm/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormDeliveryTerm
                    title={t('common.create') + ' ' + t('menu.deliveryTerm')}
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

            createDeliveryTerm(body, action) {
                dispatch(createDeliveryTerm(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateDeliveryTermController)
