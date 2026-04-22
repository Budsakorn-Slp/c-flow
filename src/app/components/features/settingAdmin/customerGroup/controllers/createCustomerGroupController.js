import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormCustomerGroup from '../views/viewFormCustomerGroup'
import HeaderForm from '../../component/headerForm'
import { createCustomerGroup } from '../../../../../redux/actions/masterData/customerGroupAPI'

class CreateCustomerGroupController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/customerGroup`)
    }

    submitData = (body) => {
        this.props.createCustomerGroup(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/customerGroup/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormCustomerGroup
                    title={t('common.create') + ' ' + t('menu.customerGroup')}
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

            createCustomerGroup(body, action) {
                dispatch(createCustomerGroup(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateCustomerGroupController)
