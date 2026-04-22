import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadPurposeById,
    updatePurpose
} from '../../../../../redux/actions/masterData/purposeAPI'
import ViewFormPurpose from '../views/viewFormPurpose'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getPurpose } from '../../../../../redux/selectors/masterData/purpose'

class UpdatePurposeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/purpose/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/purpose/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updatePurpose(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/purpose/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/purpose`)
    }

    render() {
        const { t, purpose, isLoading } = this.props
        if (purpose === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.purpose')}
                    />
                    <ViewFormPurpose
                        title={t('common.update') + ' ' + t('menu.purpose')}
                        data={purpose}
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
            purpose: getPurpose(state),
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
            loadPurposeById() {
                dispatch(loadPurposeById(id))
            },
            updatePurpose(body, action) {
                dispatch(updatePurpose(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadPurposeById()
        }
    })
)(UpdatePurposeController)
