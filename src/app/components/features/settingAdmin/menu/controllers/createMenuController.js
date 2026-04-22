import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate, getLanguage } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewFormMenu from '../views/viewFormMenu'
import HeaderForm from '../../component/headerForm'
import { createMenu } from '../../../../../redux/actions/masterData/menuAPI'
import { getMenuTypes } from '../../../../../redux/selectors/masterData/menuType'
import { makeSelectIdOption } from '../../../../../share/constant'

class CreateMenuController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/menu`)
    }

    submitData = (body) => {
        this.props.createMenu(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/menu/view/${res.data.id}`)
        }
    }

    render() {
        const { t, menuTypes } = this.props
        const langEn = getLanguage() === "en"

        const menuTypeOptions = Array.isArray(menuTypes) && menuTypes.length > 0
            ? makeSelectIdOption(menuTypes, langEn) : []
        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFormMenu
                    title={t('common.create') + ' ' + t('menu.menu')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
                    menuTypeOptions={menuTypeOptions}
                />
            </React.Fragment>
        )

    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            menuTypes: getMenuTypes(state),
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

            createMenu(body, action) {
                dispatch(createMenu(body, action))
            },

        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateMenuController)
