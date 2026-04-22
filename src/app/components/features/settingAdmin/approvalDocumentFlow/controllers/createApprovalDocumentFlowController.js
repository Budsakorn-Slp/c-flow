import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { loadAllApproveFlowDocument, updateDocumentApprovalFlow } from "../../../../../redux/actions/masterData/approveFlowDocumentAPI";
import { loadAllDocumentCode } from "../../../../../redux/actions/masterData/documentMasterAPII";
import ViewFromApprovalDocumentFlow from "../views/viewFromApprovalDocumentFlow";
import { getApproveFlows } from "../../../../../redux/selectors/masterData/approveFlowDocument";
import { getDocumentMasters } from "../../../../../redux/selectors/masterData/documentMaster";
import { makeSelectDocumentCodeOption } from "../../../../../share/constant";


class CreateApprovalDocumentFlowController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/approvalDocumentFlow`)
    }

    submitData = (body) => {
        this.props.updateDocumentApprovalFlow(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/approvalDocumentFlow/view/${res.data.id}`)
        }
    }

    render() {
        const { t, approveFlows, allDocumentCode } = this.props
        console.log(this.props)


        let findDatas = Array.isArray(approveFlows) && approveFlows.length > 0 ? approveFlows : null
        let documentCodeMasterData = []
        Array.isArray(allDocumentCode) && allDocumentCode.length > 0 &&
            allDocumentCode.forEach(b => {
                const datas = Array.isArray(approveFlows) && approveFlows.length > 0 ? findDatas.filter(bz => bz.code === b.code) : []
                console.log(datas)
                if (Array.isArray(datas) && datas.length === 0)
                    documentCodeMasterData.push({
                        ...b,
                        name: b.name ? b.name.slice(3) : ""
                    })

            })

        console.log("documentCoeMasterData", documentCodeMasterData)
        // text.slice(3)


        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeCustomerEntertainType')}
                />
                <ViewFromApprovalDocumentFlow
                    title={t('common.create') + " " + t('menu.approvalDocumentFlow')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
                    documentCodeMasterData={makeSelectDocumentCodeOption(documentCodeMasterData)}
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
            approveFlows: getApproveFlows(state),
            allDocumentCode: getDocumentMasters(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadAllApproveFlowDocument() {
                dispatch(loadAllApproveFlowDocument())
            },
            loadAllDocumentCode() {
                dispatch(loadAllDocumentCode())
            },
            updateDocumentApprovalFlow(body, action) {
                dispatch(updateDocumentApprovalFlow(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllApproveFlowDocument()
            this.props.loadAllDocumentCode()
        }
    })
)(CreateApprovalDocumentFlowController);
