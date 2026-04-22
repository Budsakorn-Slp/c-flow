import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewMenu from "../views/viewMenu";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteMenu, loadAllMenu } from "../../../../../redux/actions/masterData/menuAPI";
import { getMenus } from "../../../../../redux/selectors/masterData/menu";
import { loadAllMenuType } from "../../../../../redux/actions/masterData/menuTypeAPI";
import { getMenuTypes } from "../../../../../redux/selectors/masterData/menuType";


class MenuController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/menu/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/menu/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/menu/update/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: "" })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteMenu(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllMenu()
    }

    render() {
        const { t, menus, menuTypes } = this.props
        const { isOpenConfirmModal } = this.state
        if (!Array.isArray(menuTypes) && menuTypes.length === 0) {
            this.props.loadAllMenuType()
        }
        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + " " + t('menu.menu')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewMenu
                    datas={menus}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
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
            menus: getMenus(state),
            menuTypes: getMenuTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllMenu() {
                dispatch(loadAllMenu());
            },
            deleteMenu(id, action) {
                dispatch(deleteMenu(id, action))
            },
            loadAllMenuType() {
                dispatch(loadAllMenuType())
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            const { loadAllMenuType, loadAllMenu } = this.props
            loadAllMenu()
            loadAllMenuType()
        }
    })
)(MenuController);
