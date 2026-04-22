import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadVenderById,
    updateVender
} from '../../../../../redux/actions/masterData/venderAPI'
import ViewFormVender from '../views/viewFormVender'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getVender } from '../../../../../redux/selectors/masterData/vender'

class UpdateVenderController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/vender/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/vender/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateVender(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/vender/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/vender`)
    }

    render() {
        const { t, masterVender, isLoading } = this.props
        if (masterVender === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.vender')}
                    />
                    <ViewFormVender
                        title={t('common.update') + ' ' + t('menu.vender')}
                        data={masterVender}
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
            masterVender: getVender(state),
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
            loadVenderById() {
                dispatch(loadVenderById(id))
            },
            updateVender(body, action) {
                dispatch(updateVender(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadVenderById()
        }
    })
)(UpdateVenderController)
