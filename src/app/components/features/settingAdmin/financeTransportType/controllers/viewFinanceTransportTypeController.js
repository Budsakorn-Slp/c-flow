import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormFinanceTransportType from "../views/viewFormFinanceTransportType";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getFinanceTransportType } from "../../../../../redux/selectors/masterData/financeTransportType";
import { loadFinanceTransportTypeById } from "../../../../../redux/actions/masterData/financeTransportTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewFinanceTransportTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/financeTransportType/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeTransportType`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceTransportType/update/${id}`)
    }

    render() {
        const { t, financeTransportType, isLoading } = this.props
        console.log(this.props)
        if (financeTransportType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.financeTransportType')}

                    />
                    <ViewFormFinanceTransportType
                        title={t('common.view') + " " + t('menu.financeTransportType')}
                        data={financeTransportType}
                        backFn={this.backFn}
                        isView={true}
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
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadFinanceTransportTypeById()
        }
    })
)(ViewFinanceTransportTypeController);
