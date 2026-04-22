import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadPaymentTermById,
    updatePaymentTerm
} from '../../../../../redux/actions/masterData/paymentTermAPI'
import ViewFormPaymentTerm from '../views/viewFormPaymentTerm'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getPaymentTerm } from '../../../../../redux/selectors/masterData/paymentTerm'

class UpdatePaymentTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/paymentTerm/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/paymentTerm/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updatePaymentTerm(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/paymentTerm/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/paymentTerm`)
    }

    render() {
        const { t, masterPaymentTerm, isLoading } = this.props
        if (masterPaymentTerm === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.paymentTerm')}
                    />
                    <ViewFormPaymentTerm
                        title={t('common.update') + ' ' + t('menu.paymentTerm')}
                        data={masterPaymentTerm}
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
            masterPaymentTerm: getPaymentTerm(state),
            isLoading: getLoading(state)
        }),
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
            loadPaymentTermById() {
                dispatch(loadPaymentTermById(id))
            },
            updatePaymentTerm(body, action) {
                dispatch(updatePaymentTerm(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadPaymentTermById()
        }
    })
)(UpdatePaymentTermController)
