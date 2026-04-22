import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormPurpose from '../views/viewFormPurpose'
import HeaderForm from '../../component/headerForm'
import { createPurpose } from '../../../../../redux/actions/masterData/purposeAPI'

class CreatePurposeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/purpose`)
    }

    submitData = (body) => {
        this.props.createPurpose(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/purpose/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormPurpose
                    title={t('common.create') + ' ' + t('menu.purpose')}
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

            createPurpose(body, action) {
                dispatch(createPurpose(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreatePurposeController)
