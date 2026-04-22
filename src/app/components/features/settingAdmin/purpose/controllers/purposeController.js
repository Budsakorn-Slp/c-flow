import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewPurpose from "../views/viewPurpose";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deletePurpose, loadAllPurpose } from "../../../../../redux/actions/masterData/purposeAPI";
import { getPurposes } from "../../../../../redux/selectors/masterData/purpose";


class PurposeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/purpose/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/purpose/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/purpose/update/${id}`)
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
        this.props.deletePurpose(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllPurpose()
    }

    render() {
        const { t, purposes } = this.props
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
                    title={t('common.list') + " " + t('menu.purpose')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewPurpose
                    datas={purposes}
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
            purposes: getPurposes(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllPurpose() {
                dispatch(loadAllPurpose());
            },
            deletePurpose(id, action) {
                dispatch(deletePurpose(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllPurpose()
        }
    })
)(PurposeController);
