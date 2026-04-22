import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormPurchasePersonOption from "../views/viewFormPurchasePersonOption";
import HeaderForm from "../../component/headerForm";
import { createPurchasePersonOption } from "../../../../../redux/actions/masterData/purchasePersonOptionAPI";


class CreatePurchasePersonOptionController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/purchasePersonOption`)
    }

    submitData = (body) => {
        this.props.createPurchasePersonOption(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/purchasePersonOption/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm
                // title={t('common.create') + " " + t('menu.purchasePersonOption')}
                />
                <ViewFormPurchasePersonOption
                    title={t('common.create') + " " + t('menu.purchasePersonOption')}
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

            createPurchasePersonOption(body, action) {
                dispatch(createPurchasePersonOption(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreatePurchasePersonOptionController);
