import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewMenuTypes from "../views/viewMenuTypes";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { getMenuTypes } from "../../../../../redux/selectors/masterData/menuType";
import { deleteMenuType, loadAllMenuType } from "../../../../../redux/actions/masterData/menuTypeAPI";


class ViewMenuTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/menuType/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/menuType/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/menuType/update/${id}`)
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
        this.props.deleteMenuType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllMenuType()
    }

    render() {
        const { t, menuTypes } = this.props
        const { isOpenConfirmModal } = this.state
        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + " " + t('menu.menuType')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewMenuTypes
                    datas={menuTypes}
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
            menuTypes: getMenuTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllMenuType() {
                dispatch(loadAllMenuType(id));
            },
            deleteMenuType(id, action) {
                dispatch(deleteMenuType(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllMenuType()
        }
    })
)(ViewMenuTypeController);
