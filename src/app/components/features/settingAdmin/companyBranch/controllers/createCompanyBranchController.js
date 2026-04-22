import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormCompanyBranch from '../views/viewFormCompanyBranch'
import HeaderForm from '../../component/headerForm'
import { createCompanyBranch } from '../../../../../redux/actions/masterData/companyBranchAPI'

class CreateCompanyBranchController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/companyBranch`)
    }

    submitData = (body) => {
        this.props.createCompanyBranch(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/companyBranch/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormCompanyBranch
                    title={t('common.create') + ' ' + t('menu.companyBranch')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
                    onChangeEditor={this.submitData}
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

            createCompanyBranch(body, action) {
                dispatch(createCompanyBranch(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() { }
    })
)(CreateCompanyBranchController)
