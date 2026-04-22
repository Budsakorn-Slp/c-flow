import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormFinanceTransportType from "../views/viewFormFinanceTransportType";
import HeaderForm from "../../component/headerForm";
import { createFinanceTransportType } from "../../../../../redux/actions/masterData/financeTransportTypeAPI";


class CreateFinanceTransportTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/financeTransportType`)
    }

    submitData = (body) => {
        this.props.createFinanceTransportType(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/financeTransportType/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.financeTransportType')}
                />
                <ViewFormFinanceTransportType
                    title={t('common.create') + " " + t('menu.financeTransportType')}
                    submitData={this.submitData}
                    backFn={this.backFn}
                    isCreate={true}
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
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },

            createFinanceTransportType(body, action) {
                dispatch(createFinanceTransportType(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateFinanceTransportTypeController);
