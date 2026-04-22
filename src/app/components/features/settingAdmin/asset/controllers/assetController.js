import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import ModalConfirmRemove from '../../component/modalConfirmRemove'
import { deleteAsset, loadAllAsset } from '../../../../../redux/actions/masterData/assetTypeAPI'
import { getAssetMasters } from '../../../../../redux/selectors/masterData/assetType'
import ViewAsset from '../views/viewAsset'
import { teamId } from '../../../../../constant'

class AssetController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            canChangeData: false,
        }
    }
    componentDidMount() {
        let params = `ownerTeamId=${teamId}`
        this.props.loadAllAsset(params, this.actionCallAsset)
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/asset/viewUser/${id}`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/asset/updateInfo/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/asset/update`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: '' })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteAsset(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        let params = `ownerTeamId=${teamId}`
        this.backAction()
        this.props.loadAllAsset(params, this.actionCallAsset)
    }
    actionCallAsset = (callBack) => {
        const { canChange } = callBack
        this.setState({ canChangeData: canChange })
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            // this.onSetDataList()
        })
    }


    
    render() {
        const { t, assetMasters } = this.props
        const { isOpenConfirmModal, canChangeData,} = this.state
        
        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + ' ' + t('menu.asset')}
                    actionFn={this.crateFn}
                    buttonTitle={t('settings.updateStock')}
                    isShowButton={true}
                    isCanAction={canChangeData}
                />
                <ViewAsset datas={assetMasters} viewFn={this.viewFn} updateFn={this.updateFn} deleteFn={this.deleteFn} />
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            assetMasters: getAssetMasters(state)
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
            loadAllAsset(params, action) {
                dispatch(loadAllAsset(params, action))
            },
            deleteAsset(id, action) {
                dispatch(deleteAsset(id, action))
            }
        })
    ),
    lifecycle({})
)(AssetController)
