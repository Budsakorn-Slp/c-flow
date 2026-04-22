import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteAssetType, loadAllAssetType } from "../../../../../redux/actions/masterData/assetTypeAPI";
import { getAssetTypes } from "../../../../../redux/selectors/masterData/assetType";
import ViewAssetType from "../views/viewAssetType";


class AssetTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/assetType/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/assetType/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/assetType/update/${id}`)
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
        this.props.deleteAssetType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllAssetType()
    }

    render() {
        const { t, assetTypes } = this.props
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
                    title={t('common.list') + " " + t('menu.assetType')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewAssetType
                    datas={assetTypes}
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
            assetTypes: getAssetTypes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllAssetType() {
                dispatch(loadAllAssetType());
            },
            deleteAssetType(id, action) {
                dispatch(deleteAssetType(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllAssetType()
        }
    })
)(AssetTypeController);
