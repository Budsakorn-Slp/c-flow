import React from "react";
import { withRouter } from 'react-router-dom';
import { translate, getLanguage } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { loadAllAsset, loadAllAssetType, upsertAsset } from "../../../../../redux/actions/masterData/assetTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";
import { getAssetMasters, getAssetTypes } from "../../../../../redux/selectors/masterData/assetType";
import ViewFormAsset from "../views/viewFormAsset";
import { teamId } from "../../../../../constant";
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
        // console.log("update", body)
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
        const { t, asset, assetTypes } = this.props
        const langEn = getLanguage() === "en"
        const assetTypeOptions = Array.isArray(assetTypes) && assetTypes.length > 0 ? makeSelectIdOption(assetTypes, langEn) : []
        console.log("assetTypes", assetTypes)
        console.log("assetTypeOptions", assetTypeOptions)
        if (assetTypes === REQUEST_STATE) {
            return <React.Fragment />
        } else {


            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.asset')}
                    />
                    <ViewFormAsset
                        title={t('common.manage') + " " + t('menu.asset')}
                        data={asset}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isCreate={true}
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
            assetMasters: getAssetMasters(state),
            isLoading: getLoading(state),
            assetTypes: getAssetTypes(state),

        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadAllAsset(action) {
                dispatch(loadAllAsset(teamId, action))
            },
            upsertAsset(body, action) {
                dispatch(upsertAsset(body, action))
            },
            loadAllAssetType(action) {
                dispatch(loadAllAssetType(action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllAssetType()
        }
    })
)(UpdateAssetController);
