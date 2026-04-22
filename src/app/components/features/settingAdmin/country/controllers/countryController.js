import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewCountry from "../views/viewCountry";
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import { deleteCountry, loadAllCountry } from "../../../../../redux/actions/masterData/countryAPI";
import { getCountrys, getCanChangeCountrys } from "../../../../../redux/selectors/masterData/country";


class CountryController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/country/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/country/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/country/update/${id}`)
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
        this.props.deleteCountry(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllCountry()
    }

    render() {
        const { t, countrys , canChangeCountrys } = this.props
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
                    title={t('common.list') + " " + t('menu.country')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canChangeCountrys}
                />
                <ViewCountry
                    datas={countrys}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                    isCanAction={canChangeCountrys}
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
            countrys: getCountrys(state),
            canChangeCountrys: getCanChangeCountrys(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            loadAllCountry() {
                dispatch(loadAllCountry());
            },
            deleteCountry(id, action) {
                dispatch(deleteCountry(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllCountry()
        }
    })
)(CountryController);
