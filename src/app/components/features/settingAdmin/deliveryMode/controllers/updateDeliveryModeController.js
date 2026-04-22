import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadDeliveryModeById,
    updateDeliveryMode
} from '../../../../../redux/actions/masterData/deliveryModeAPI'
import ViewFormDeliveryMode from '../views/viewFormDeliveryMode'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getDeliveryMode } from '../../../../../redux/selectors/masterData/deliveryMode'

class UpdateDeliveryModeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/deliveryMode/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/deliveryMode/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateDeliveryMode(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/deliveryMode/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/deliveryMode`)
    }

    render() {
        const { t, deliveryMasterMode, isLoading } = this.props
        if (deliveryMasterMode === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.deliveryMode')}
                    />
                    <ViewFormDeliveryMode
                        title={t('common.update') + ' ' + t('menu.deliveryMode')}
                        data={deliveryMasterMode}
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
            deliveryMasterMode: getDeliveryMode(state),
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
            loadDeliveryModeById() {
                dispatch(loadDeliveryModeById(id))
            },
            updateDeliveryMode(body, action) {
                dispatch(updateDeliveryMode(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadDeliveryModeById()
        }
    })
)(UpdateDeliveryModeController)
