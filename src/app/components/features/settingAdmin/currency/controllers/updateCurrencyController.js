import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadCurrencyById,
    updateCurrency
} from '../../../../../redux/actions/masterData/currencyAPI'
import ViewFormCurrency from '../views/viewFormCurrency'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getCurrency } from '../../../../../redux/selectors/masterData/currency'

class UpdateCurrencyController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/currency/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/currency/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateCurrency(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/currency/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/currency`)
    }

    render() {
        const { t, masterCurrency, isLoading } = this.props
        if (masterCurrency === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.currency')}
                    />
                    <ViewFormCurrency
                        title={t('common.update') + ' ' + t('menu.currency')}
                        data={masterCurrency}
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
            masterCurrency: getCurrency(state),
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
            loadCurrencyById() {
                dispatch(loadCurrencyById(id))
            },
            updateCurrency(body, action) {
                dispatch(updateCurrency(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCurrencyById()
        }
    })
)(UpdateCurrencyController)
