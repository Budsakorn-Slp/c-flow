import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormPaymentTerm from '../views/viewFormPaymentTerm'
import HeaderForm from '../../component/headerForm'
import { createPaymentTerm } from '../../../../../redux/actions/masterData/paymentTermAPI'

class CreatePaymentTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/paymentTerm`)
    }

    submitData = (body) => {
        this.props.createPaymentTerm(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/paymentTerm/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormPaymentTerm
                    title={t('common.create') + ' ' + t('menu.paymentTerm')}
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

            createPaymentTerm(body, action) {
                dispatch(createPaymentTerm(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreatePaymentTermController)
