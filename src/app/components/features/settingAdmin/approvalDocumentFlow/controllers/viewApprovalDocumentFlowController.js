import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { loadAllApproveFlowDocument, loadDocumentApprovalFlowById } from "../../../../../redux/actions/masterData/approveFlowDocumentAPI";
import { loadAllDocumentCode } from "../../../../../redux/actions/masterData/documentMasterAPII";
import ViewFromApprovalDocumentFlow from "../views/viewFromApprovalDocumentFlow";
import { getApproveFlow, getApproveFlows } from "../../../../../redux/selectors/masterData/approveFlowDocument";
import { getDocumentMasters } from "../../../../../redux/selectors/masterData/documentMaster";
import { makeSelectDocumentCodeOption } from "../../../../../share/constant";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewApprovalDocumentFlowController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/approvalDocumentFlow`)
    }

    render() {
        const { t, approveFlows, allDocumentCode, approveFlow, isLoading, match: { params: { id } } } = this.props
        if (approveFlow === REQUEST_STATE || approveFlows === REQUEST_STATE || allDocumentCode === REQUEST_STATE
            || isLoading || (approveFlow && approveFlow.id && approveFlow.id !== id)) {
            return <React.Fragment />
        } else {
            // code
            let documentCodeMasterData = Array.isArray(allDocumentCode) && allDocumentCode.length > 0 ? allDocumentCode : []
            // Array.isArray(allDocumentCode) && allDocumentCode.length > 0 &&
            //     allDocumentCode.forEach(b => {
            //         const datas = Array.isArray(approveFlows) && approveFlows.length > 0 ? findDatas.filter(bz => bz.code === b.code) : []
            //         console.log(datas)
            //         if (Array.isArray(datas) && datas.length === 0)
            //             documentCodeMasterData.push({
            //                 ...b,
            //                 name: b.name ? b.name.slice(3) : ""
            //             })

            //     })

            console.log("documentCoeMasterData", approveFlow)
            console.log("documentCoeMasterData", documentCodeMasterData)
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                    />
                    <ViewFromApprovalDocumentFlow
                        title={t('common.view') + " " + t('menu.approvalDocumentFlow')}
                        submitData={this.submitData}
                        backFn={this.backFn}
                        isView={true}
                        data={approveFlow}
                        documentCodeMasterData={makeSelectDocumentCodeOption(documentCodeMasterData)}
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
            approveFlows: getApproveFlows(state),
            approveFlow: getApproveFlow(state),
            allDocumentCode: getDocumentMasters(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadAllApproveFlowDocument(action) {
                dispatch(loadAllApproveFlowDocument(action))
            },
            loadAllDocumentCode(action) {
                dispatch(loadAllDocumentCode(action))
            },
            loadDocApprovalFlowById(action) {
                dispatch(loadDocumentApprovalFlowById(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadDocApprovalFlowById()
            this.props.loadAllApproveFlowDocument()
            this.props.loadAllDocumentCode()
        }
    })
)(ViewApprovalDocumentFlowController);
