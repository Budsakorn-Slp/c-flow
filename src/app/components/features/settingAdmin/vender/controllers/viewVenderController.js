/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormVender from "../views/viewFormVender";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getVender } from "../../../../../redux/selectors/masterData/vender";
import { loadVenderById } from "../../../../../redux/actions/masterData/venderAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewVenderController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/vender/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/vender`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/vender/update/${id}`)
    }

    render() {
        const { t, masterVender, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (masterVender === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.vender')}

                    />
                    <ViewFormVender
                        title={t('common.view') + " " + t('menu.vender')}
                        data={masterVender}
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
            masterVender: getVender(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadVenderById() {
                dispatch(loadVenderById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadVenderById()
        }
    })
)(ViewVenderController);
