import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { loadAssetTypeById, updateAssetType } from "../../../../../redux/actions/masterData/assetTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";
import { getAssetType } from "../../../../../redux/selectors/masterData/assetType";
import ViewFormAssetType from "../views/viewFormAssetType";


class ViewAssetTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/assetType/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/assetType`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceCustomerEntertainType/update/${id}`)
    }

    submitData = (body) => {
        this.props.updateAssetType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/assetType/view/${res.data.id}`)
        }
    }


    render() {
        const { t, masterAssetType, isLoading } = this.props
        console.log(this.props)
        if (masterAssetType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.assetType')}

                    />
                    <ViewFormAssetType
                        title={t('common.update') + " " + t('menu.assetType')}
                        data={masterAssetType}
                        backFn={this.backFn}
                        isCreate={true}
                        submitData={this.submitData}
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
            masterAssetType: getAssetType(state),
            isLoading: getLoading(state),

        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadAssetTypeById() {
                dispatch(loadAssetTypeById(id))
            },
            updateAssetType(body, action) {
                dispatch(updateAssetType(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAssetTypeById()
        }
    })
)(ViewAssetTypeController);
