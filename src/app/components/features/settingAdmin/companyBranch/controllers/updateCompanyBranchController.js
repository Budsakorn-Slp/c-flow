import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadCompanyBranchById,
    updateCompanyBranch
} from '../../../../../redux/actions/masterData/companyBranchAPI'
import ViewFormCompanyBranch from '../views/viewFormCompanyBranch'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getCompanyBranch } from '../../../../../redux/selectors/masterData/companyBranch'

class UpdateCompanyBranchController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }


    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/companyBranch/view/${id}`)
    }
    
    updateFn = (body) => {
        console.log('123456',body)
        this.props.updateCompanyBranch(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/companyBranch/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/companyBranch`)
    }

    render() {
       
        const { t, companyBranch, isLoading  } = this.props
        if (companyBranch === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
          
            return (
                <React.Fragment>
                    <HeaderForm/>
                    <ViewFormCompanyBranch
                        title={t('common.update') + ' ' + t('menu.companyBranch')}
                        data={companyBranch}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
                        onChangeEditor={this.updateFn}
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
            companyBranch: getCompanyBranch(state),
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
            loadCompanyBranchById() {
                dispatch(loadCompanyBranchById(id))
            },
            updateCompanyBranch(body, action) {
                dispatch(updateCompanyBranch(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCompanyBranchById()
            
        }
    })
)(UpdateCompanyBranchController)
