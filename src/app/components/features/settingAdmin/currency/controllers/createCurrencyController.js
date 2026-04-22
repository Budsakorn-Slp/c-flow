import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormCurrency from '../views/viewFormCurrency'
import HeaderForm from '../../component/headerForm'
import { createCurrency } from '../../../../../redux/actions/masterData/currencyAPI'

class CreateCurrencyController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/currency`)
    }

    submitData = (body) => {
        this.props.createCurrency(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/currency/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormCurrency
                    title={t('common.create') + ' ' + t('menu.currency')}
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

            createCurrency(body, action) {
                dispatch(createCurrency(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateCurrencyController)
