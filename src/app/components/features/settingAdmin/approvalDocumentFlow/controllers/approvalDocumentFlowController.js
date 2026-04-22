import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import ViewApprovalDocumentFlow from "../views/viewApprovalDocumentFlow";
import { getApproveFlows } from "../../../../../redux/selectors/masterData/approveFlowDocument";
import { loadAllApproveFlowDocument } from "../../../../../redux/actions/masterData/approveFlowDocumentAPI";


class ApprovalDocumentFlowController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/approvalDocumentFlow/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/approvalDocumentFlow/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/approvalDocumentFlow/update/${id}`)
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
        this.props.deleteFinanceCustomerEntertainType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllApproveFlowDocument()
    }

    render() {
        const { t, approveFlows } = this.props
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
                    title={t('common.list') + " " + t('menu.approvalDocumentFlow')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewApprovalDocumentFlow
                    datas={approveFlows}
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
            approveFlows: getApproveFlows(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllApproveFlowDocument() {
                dispatch(loadAllApproveFlowDocument());
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllApproveFlowDocument()
        }
    })
)(ApprovalDocumentFlowController);
