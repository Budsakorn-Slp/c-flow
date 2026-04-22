import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewVender from "../views/viewVender";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteVender, loadAllVender } from "../../../../../redux/actions/masterData/venderAPI";
import { getVenders } from "../../../../../redux/selectors/masterData/vender";


class VenderController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/vender/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/vender/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/vender/update/${id}`)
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
        this.props.deleteVender(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllVender()
    }

    render() {
        const { t, venders } = this.props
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
                    title={t('common.list') + " " + t('menu.vender')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewVender
                    datas={venders}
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
            venders: getVenders(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllVender() {
                dispatch(loadAllVender());
            },
            deleteVender(id, action) {
                dispatch(deleteVender(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllVender()
        }
    })
)(VenderController);
