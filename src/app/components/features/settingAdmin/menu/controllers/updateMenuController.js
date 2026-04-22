/* eslint-disable no-unused-vars */
import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate, getLanguage } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadMenuById,
    updateMenu
} from '../../../../../redux/actions/masterData/menuAPI'
import ViewFormMenu from '../views/viewFormMenu'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getMenu } from '../../../../../redux/selectors/masterData/menu'
import { getMenuType, getMenuTypes } from "../../../../../redux/selectors/masterData/menuType";
import { loadAllMenuType } from "../../../../../redux/actions/masterData/menuTypeAPI";
import { makeSelectIdOption } from "../../../../../share/constant";


class UpdateMenuController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/menu/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/menu/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateMenu(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/menu/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/menu`)
    }

    render() {
        const { t, menu, menuTypes,
            isLoading, match: { params: { id } } } = this.props
        const langEn = getLanguage() === "en"
        console.log(this.props)

        if (menu === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            const menuTypeOptions = Array.isArray(menuTypes) && menuTypes.length > 0
                ? makeSelectIdOption(menuTypes, langEn) : []

            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.menu')}
                    />
                    <ViewFormMenu
                        title={t('common.update') + ' ' + t('menu.menu')}
                        data={menu}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
                        menuTypeOptions={menuTypeOptions}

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
            menu: getMenu(state),
            menuTypes: getMenuTypes(state),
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
            loadMenuById() {
                dispatch(loadMenuById(id))
            },
            updateMenu(body, action) {
                dispatch(updateMenu(id, body, action))
            },
            loadAllMenuType() {
                dispatch(loadAllMenuType())
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            const { loadMenuById, loadAllMenuType } = this.props
            loadMenuById()
            // loadAllMenuType()
        }
    })
)(UpdateMenuController)
