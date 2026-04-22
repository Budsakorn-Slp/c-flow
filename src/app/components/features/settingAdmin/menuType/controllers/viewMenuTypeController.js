/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormMenuType from "../views/viewFormMenuType";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getMenuType } from "../../../../../redux/selectors/masterData/menuType";
import { loadMenuTypeById } from "../../../../../redux/actions/masterData/menuTypeAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewMenuTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/menuType/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/menuType`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/menuType/update/${id}`)
    }

    render() {
        const { t, menuType, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (menuType === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.menuType')}

                    />
                    <ViewFormMenuType
                        title={t('common.view') + " " + t('menu.menuType')}
                        data={menuType}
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
            menuType: getMenuType(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadMenuTypeById() {
                dispatch(loadMenuTypeById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadMenuTypeById()
        }
    })
)(ViewMenuTypeController);
