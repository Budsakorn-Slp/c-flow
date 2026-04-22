import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadCustomerGroupById,
    updateCustomerGroup
} from '../../../../../redux/actions/masterData/customerGroupAPI'
import ViewFormCustomerGroup from '../views/viewFormCustomerGroup'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getCustomerGroup } from '../../../../../redux/selectors/masterData/customerGroup'

class UpdateCustomerGroupController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/customerGroup/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/customerGroup/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateCustomerGroup(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/customerGroup/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/customerGroup`)
    }

    render() {
        const { t, masterCustomerGroup, isLoading } = this.props
        if (masterCustomerGroup === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.customerGroup')}
                    />
                    <ViewFormCustomerGroup
                        title={t('common.update') + ' ' + t('menu.customerGroup')}
                        data={masterCustomerGroup}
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
            masterCustomerGroup: getCustomerGroup(state),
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
            loadCustomerGroupById() {
                dispatch(loadCustomerGroupById(id))
            },
            updateCustomerGroup(body, action) {
                dispatch(updateCustomerGroup(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCustomerGroupById()
        }
    })
)(UpdateCustomerGroupController)
