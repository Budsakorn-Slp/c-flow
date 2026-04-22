import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import { getFinanceCustomerEntertainType } from '../../../../../redux/selectors/masterData/financeCustomerEntertainType'
import {
    loadFinanceCustomerEntertainTypeById,
    updateFinanceCustomerEntertainType
} from '../../../../../redux/actions/masterData/financeCustomerEntertainTypeAPI'
import ViewFormFinanceCustomerEntertainType from '../views/viewFormFinanceCustomerEntertainType'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'

class UpdateFinanceCustomerEntertainTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/financeCustomerEntertainType/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateFinanceCustomerEntertainType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/financeCustomerEntertainType/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeCustomerEntertainType`)
    }

    render() {
        const { t, financeCustomerEntertainType, isLoading } = this.props
        if (financeCustomerEntertainType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.financeCustomerEntertainType')}
                    />
                    <ViewFormFinanceCustomerEntertainType
                        title={t('common.update') + ' ' + t('menu.financeCustomerEntertainType')}
                        data={financeCustomerEntertainType}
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
            financeCustomerEntertainType: getFinanceCustomerEntertainType(state),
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
            loadFinanceCustomerEntertainTypeById() {
                dispatch(loadFinanceCustomerEntertainTypeById(id))
            },
            updateFinanceCustomerEntertainType(body, action) {
                dispatch(updateFinanceCustomerEntertainType(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadFinanceCustomerEntertainTypeById()
        }
    })
)(UpdateFinanceCustomerEntertainTypeController)
