import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../../component/headerForm";
import { REQUEST_STATE } from "../../../../../../redux/types";
import { getProjectStrategicObj } from "../../../../../../redux/selectors/masterData/projectStrategicObj";
import { loadProjectStrategicObjById, updateProjectStrategicObj } from "../../../../../../redux/actions/masterData/ProjectStrategicObjAPI"
import ViewFormProjectStrategicObj from "../views/viewFromProjectStrategicObj"
import { getLoading } from "../../../../../../redux/selectors/selectorCallAPI";


class UpdateProjectStrategicObjController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/projectStrategicObj/view/${id}`)
    }

    updateFn = (body) => {
        this.props.updateProjectStrategicObj(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/projectStrategicObj/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projectStrategicObj`)
    }

    render() {
        const { t, projectStrategicObj, isLoading } = this.props
        if (projectStrategicObj === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm/>
                    <ViewFormProjectStrategicObj
                        title={t('common.update') + " " + t('ProjectStrategicObj')}
                        data={projectStrategicObj}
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
            projectStrategicObj: getProjectStrategicObj(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadProjectStrategicObjById() {
                dispatch(loadProjectStrategicObjById(id))
            },
            updateProjectStrategicObj(body, action) {
                dispatch(updateProjectStrategicObj(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadProjectStrategicObjById()
        }
    })
)(UpdateProjectStrategicObjController);
