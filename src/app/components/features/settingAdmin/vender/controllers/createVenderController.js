import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormVender from '../views/viewFormVender'
import HeaderForm from '../../component/headerForm'
import { createVender } from '../../../../../redux/actions/masterData/venderAPI'

class CreateVenderController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/vender`)
    }

    submitData = (body) => {
        this.props.createVender(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/vender/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormVender
                    title={t('common.create') + ' ' + t('menu.vender')}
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

            createVender(body, action) {
                dispatch(createVender(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateVenderController)
