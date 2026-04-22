import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadDeliveryTermById,
    updateDeliveryTerm
} from '../../../../../redux/actions/masterData/deliveryTermAPI'
import ViewFormDeliveryTerm from '../views/viewFormDeliveryTerm'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getDeliveryTerm } from '../../../../../redux/selectors/masterData/deliveryTerm'

class UpdateDeliveryTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryTerm/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/deliveryTerm/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateDeliveryTerm(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/deliveryTerm/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/deliveryTerm`)
    }

    render() {
        const { t, deliveryMasterTerm, isLoading } = this.props
        if (deliveryMasterTerm === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.deliveryTerm')}
                    />
                    <ViewFormDeliveryTerm
                        title={t('common.update') + ' ' + t('menu.deliveryTerm')}
                        data={deliveryMasterTerm}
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
            deliveryMasterTerm: getDeliveryTerm(state),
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
            loadDeliveryTermById() {
                dispatch(loadDeliveryTermById(id))
            },
            updateDeliveryTerm(body, action) {
                dispatch(updateDeliveryTerm(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadDeliveryTermById()
        }
    })
)(UpdateDeliveryTermController)
