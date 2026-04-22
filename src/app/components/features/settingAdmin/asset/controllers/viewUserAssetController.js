import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate, getLanguage } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import { loadAllAssetType, loadAssetById, updateInfoAsset } from '../../../../../redux/actions/masterData/assetTypeAPI'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getAssetMaster, getAssetTypes } from '../../../../../redux/selectors/masterData/assetType'
import { makeSelectIdOption } from '../../../../../share/constant'
import ViewUserUseAsset from '../views/viewUserUseAsset'

class ViewUserAssetController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/asset`)
    }

    render() {
        const { t, assetTypes, assetMaster } = this.props
        const lang = getLanguage()
        const assetTypeOptions = Array.isArray(assetTypes) && assetTypes.length > 0 ? makeSelectIdOption(assetTypes, lang) : []
        console.log('assetTypes', assetTypes)
        console.log('assetTypeOptions', assetTypeOptions)
        if (assetMaster === REQUEST_STATE || assetTypes === REQUEST_STATE) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.asset')}
                    />
                    <ViewUserUseAsset
                        title={t('common.view') + ' ' + t('menu.userUseAsset')}
                        data={{
                            ...assetMaster,
                            assetTypeId: assetMaster && assetMaster.assetTypeId && assetMaster.assetTypeId.id ? assetMaster.assetTypeId.id : ''
                        }}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
                        getData={this.props.loadAllAsset}
                        assetTypeOptions={assetTypeOptions}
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
            assetMaster: getAssetMaster(state),
            isLoading: getLoading(state),
            assetTypes: getAssetTypes(state)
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
            loadAllAsset(action) {
                dispatch(loadAssetById(id, action))
            },
            upsertAsset(body, action) {
                dispatch(updateInfoAsset(id, body, action))
            },
            loadAllAssetType(action) {
                dispatch(loadAllAssetType(action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            const { loadAllAssetType, loadAllAsset } = this.props
            loadAllAssetType()
            loadAllAsset()
        }
    })
)(ViewUserAssetController)
