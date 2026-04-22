import React from "react";
import { withRouter } from "react-router-dom";
import { translate } from "react-switch-lang";
import { compose, lifecycle } from "recompose";
import { connect } from "react-redux";
import HeaderForm from "../../component/headerForm";
import {loadAllApproveFlowDocument,loadDocumentApprovalFlowById, updateDocumentApprovalFlow,} from "../../../../../redux/actions/masterData/approveFlowDocumentAPI";
import { loadAllDocumentCode } from "../../../../../redux/actions/masterData/documentMasterAPII";
import ViewFromApprovalDocumentFlow from "../views/viewFromApprovalDocumentFlow";
import {getApproveFlow,getApproveFlows,} from "../../../../../redux/selectors/masterData/approveFlowDocument";
import { getDocumentMasters } from "../../../../../redux/selectors/masterData/documentMaster";
import { makeSelectDocumentCodeOption } from "../../../../../share/constant";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";

class UpdateApprovalDocumentFlowController extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  backFn = () => {
    this.props.history.replace(`/adminSetting/approvalDocumentFlow`);
  };

  submitData = (body) => {
    this.props.updateDocumentApprovalFlow(body, this.doAction);
  };

  doAction = (res) => {
    if (res && res.result) {
      this.props.history.replace(
        `/adminSetting/approvalDocumentFlow/view/${res.data.id}`
      );
    }
  };

  render() {
    const {t,approveFlows,allDocumentCode,approveFlow,isLoading,match: {params: { id },},
    } = this.props;
    if (approveFlow === REQUEST_STATE ||approveFlows === REQUEST_STATE ||allDocumentCode === REQUEST_STATE ||isLoading ||
      (approveFlow && approveFlow.id && approveFlow.id !== id)
    ) {
      return <React.Fragment />;
    } else {
      // code
      let documentCodeMasterData =
        Array.isArray(allDocumentCode) && allDocumentCode.length > 0 ? allDocumentCode: [];

      return (
        <React.Fragment>
          <HeaderForm />
          <ViewFromApprovalDocumentFlow
            title={t("common.update") + " " + t("menu.approvalDocumentFlow")}
            submitData={this.submitData}
            backFn={this.backFn}
            isCreate={true}
            isUpdate={true}
            data={approveFlow}
            documentCodeMasterData={makeSelectDocumentCodeOption(
              documentCodeMasterData
            )}
          />
        </React.Fragment>
      );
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
      isLoading: getLoading(state),
    }),
    (
      dispatch,
      {
        history,
        match: {
          params: { id },
        },
      }
    ) => ({
      loadAllApproveFlowDocument() {
        dispatch(loadAllApproveFlowDocument());
      },
      loadAllDocumentCode() {
        dispatch(loadAllDocumentCode());
      },
      loadDocumentApprovalFlowById(action) {
        dispatch(loadDocumentApprovalFlowById(id, action));
      },
      updateDocumentApprovalFlow(body, action) {
        dispatch(updateDocumentApprovalFlow(body, action));
      },
    })
  ),
  lifecycle({
    componentDidMount() {
      this.props.loadDocumentApprovalFlowById();
      this.props.loadAllApproveFlowDocument();
      this.props.loadAllDocumentCode();
    },
  })
)(UpdateApprovalDocumentFlowController);
