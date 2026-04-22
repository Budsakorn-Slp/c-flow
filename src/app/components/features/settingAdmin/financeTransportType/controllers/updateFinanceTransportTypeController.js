import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getFinanceTransportType } from "../../../../../redux/selectors/masterData/financeTransportType";
import { loadFinanceTransportTypeById, updateFinanceTransportType } from "../../../../../redux/actions/masterData/financeTransportTypeAPI";
import ViewFormFinanceTransportType from "../views/viewFormFinanceTransportType";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class UpdateFinanceTransportTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeTransportType/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/financeTransportType/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateFinanceTransportType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/financeTransportType/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeTransportType`)
    }

    render() {
        const { t, financeTransportType, isLoading } = this.props
        if (financeTransportType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.financeTransportType')}
                    />
                    <ViewFormFinanceTransportType
                        title={t('common.update') + " " + t('menu.financeTransportType')}
                        data={financeTransportType}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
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
            financeTransportType: getFinanceTransportType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadFinanceTransportTypeById() {
                dispatch(loadFinanceTransportTypeById(id))
            },
            updateFinanceTransportType(body, action) {
                dispatch(updateFinanceTransportType(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadFinanceTransportTypeById()
        }
    })
)(UpdateFinanceTransportTypeController);
