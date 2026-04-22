/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate, getLanguage } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormMenu from "../views/viewFormMenu";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getMenu } from "../../../../../redux/selectors/masterData/menu";
import { loadMenuById } from "../../../../../redux/actions/masterData/menuAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";
import { getMenuType, getMenuTypes } from "../../../../../redux/selectors/masterData/menuType";
import { loadAllMenuType } from "../../../../../redux/actions/masterData/menuTypeAPI";
import { makeSelectIdOption } from "../../../../../share/constant";


class ViewMenuController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/menu/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/menu`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/menu/update/${id}`)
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
                    // title={t('common.view') + " " + t('menu.menu')}

                    />
                    <ViewFormMenu
                        title={t('common.view') + " " + t('menu.menu')}
                        data={menu}
                        backFn={this.backFn}
                        isView={true}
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
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadMenuById() {
                dispatch(loadMenuById(id))
            },

        })
    ),
    lifecycle({
        componentDidMount() {
            const { loadMenuById } = this.props
            loadMenuById()
        }
    })
)(ViewMenuController);
