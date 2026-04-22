import React from "react";
import { withRouter } from 'react-router-dom';
import { translate, getLanguage } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import {  loadAllAssetType, loadAssetById, updateInfoAsset } from "../../../../../redux/actions/masterData/assetTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";
import { getAssetMaster, getAssetTypes } from "../../../../../redux/selectors/masterData/assetType";
import ViewFormAsset from "../views/viewFormAsset";
import { makeSelectIdOption } from "../../../../../share/constant";


class UpdateAssetController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/asset/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/asset/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.upsertAsset(body, this.doAction)
    }

    doAction = (res) => {
        console.log("upsertAsset", res)
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/asset`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/asset`)
    }



    render() {
        const { t,assetTypes, assetMaster } = this.props
        const lang = getLanguage()
        console.log("assetTypes", assetTypes)
        // console.log("assetTypeOptions", assetTypeOptions)
        if (assetMaster === REQUEST_STATE || assetTypes === REQUEST_STATE) {
            return <React.Fragment />
        } else {

            const assetTypeOptions = Array.isArray(assetTypes) && assetTypes.length > 0 ? makeSelectIdOption(assetTypes, lang) : []

            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.asset')}
                    />
                    <ViewFormAsset
                        title={t('common.update') + " " + t('menu.assetInfo')}
                        data={{ ...assetMaster, assetTypeId: assetMaster && assetMaster.assetTypeId && assetMaster.assetTypeId.id ? assetMaster.assetTypeId.id : "" }}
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
            assetTypes: getAssetTypes(state),

        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadAllAsset(action) {
                dispatch(loadAssetById(id, action))
            },
            upsertAsset(body, action) {
                dispatch(updateInfoAsset(body, action))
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
)(UpdateAssetController);
