import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadMenuTypeById,
    updateMenuType
} from '../../../../../redux/actions/masterData/menuTypeAPI'
import ViewFormMenuType from '../views/viewFormMenuType'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getMenuType } from '../../../../../redux/selectors/masterData/menuType'

class UpdateMenuTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/menuType/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/menuType/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateMenuType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/menuType/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/menuType`)
    }

    render() {
        const { t, menuType, isLoading } = this.props
        if (menuType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.menuType')}
                    />
                    <ViewFormMenuType
                        title={t('common.update') + ' ' + t('menu.menuType')}
                        data={menuType}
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
            menuType: getMenuType(state),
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
            loadMenuTypeById() {
                dispatch(loadMenuTypeById(id))
            },
            updateMenuType(body, action) {
                dispatch(updateMenuType(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadMenuTypeById()
        }
    })
)(UpdateMenuTypeController)
