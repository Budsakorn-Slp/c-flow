import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormFinanceCustomerEntertainType from '../views/viewFormFinanceCustomerEntertainType'
import HeaderForm from '../../component/headerForm'
import { createFinanceCustomerEntertainType } from '../../../../../redux/actions/masterData/financeCustomerEntertainTypeAPI'

class CreateFinanceCustomerEntertainTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType`)
    }

    submitData = (body) => {
        this.props.createFinanceCustomerEntertainType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/financeCustomerEntertainType/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormFinanceCustomerEntertainType
                    title={t('common.create') + ' ' + t('menu.financeCustomerEntertainType')}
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

            createFinanceCustomerEntertainType(body, action) {
                dispatch(createFinanceCustomerEntertainType(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {}
    })
)(CreateFinanceCustomerEntertainTypeController)
