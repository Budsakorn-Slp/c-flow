import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewCompanyBranch from "../views/viewCompanyBranch";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteCompanyBranch, loadAllCompanyBranch } from "../../../../../redux/actions/masterData/companyBranchAPI";
import { getCompanyBranchs } from "../../../../../redux/selectors/masterData/companyBranch";


class CompanyBranchController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/companyBranch/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/companyBranch/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/companyBranch/update/${id}`)
    }

    setOkrFn = (id) => {
        this.props.history.replace(`/adminSetting/companyBranch/okr/${id}`)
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
        this.props.deleteCompanyBranch(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllCompanyBranch()
    }

    render() {
        const { t, companyBranchs } = this.props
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
                    title={t('common.list') + " " + t('menu.companyBranch')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewCompanyBranch
                    datas={companyBranchs}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                    setOkrFn={this.setOkrFn}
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
            companyBranchs: getCompanyBranchs(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllCompanyBranch() {
                dispatch(loadAllCompanyBranch());
            },
            deleteCompanyBranch(id, action) {
                dispatch(deleteCompanyBranch(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllCompanyBranch()
        }
    })
)(CompanyBranchController);
