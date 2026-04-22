import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormProjectStrategicObj from "../views/viewFromProjectStrategicObj";
import HeaderForm from "../../../component/headerForm";
import { REQUEST_STATE } from "../../../../../../redux/types";
import { getProjectStrategicObj } from "../../../../../../redux/selectors/masterData/projectStrategicObj.js";
import { loadProjectStrategicObjById } from "../../../../../../redux/actions/masterData/ProjectStrategicObjAPI.js";
import { getLoading } from "../../../../../../redux/selectors/selectorCallAPI";


class ViewProjectStrategicObjController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/projectStrategicObj/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projectStrategicObj`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceWithdrawType/update/${id}`)
    }

    render() {
        const { t, projectStrategicObj, isLoading } = this.props
        console.log(this.props)
        if (projectStrategicObj === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.financeWithdrawType')}

                    />
                    <ViewFormProjectStrategicObj
                        title={t('common.view') + " " + t('menu.ProjectStrategic')}
                        data={projectStrategicObj}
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
            projectStrategicObj: getProjectStrategicObj(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadProjectStrategicObjById() {
                dispatch(loadProjectStrategicObjById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadProjectStrategicObjById()
        }
    })
)(ViewProjectStrategicObjController);
