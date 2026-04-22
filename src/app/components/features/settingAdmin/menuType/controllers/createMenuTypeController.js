import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormMenuType from '../views/viewFormMenuType'
import HeaderForm from '../../component/headerForm'
import { createMenuType } from '../../../../../redux/actions/masterData/menuTypeAPI'

class CreateMenuTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/menuType`)
    }

    submitData = (body) => {
        this.props.createMenuType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/menuType/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormMenuType
                    title={t('common.create') + ' ' + t('menu.menuType')}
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

            createMenuType(body, action) {
                dispatch(createMenuType(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateMenuTypeController)
