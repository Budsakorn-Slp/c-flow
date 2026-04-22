import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getProject } from "../../../../../redux/selectors/masterData/projects";
import { loadProjectsById, updateProject } from "../../../../../redux/actions/masterData/projectsAPI";
import ViewFormProjects from "../views/viewFormProjects";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class UpdateProjectsController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/project/view/${id}`)
    }

    updateFn = (body) => {
        this.props.updateProject(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/project/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projects`)
    }

    render() {
        const { t, project, isLoading } = this.props
        if (project === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm/>
                    <ViewFormProjects
                        title={t('common.update') + " " + t('menu.projects')}
                        data={project}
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
            project: getProject(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadProjectsById() {
                dispatch(loadProjectsById(id))
            },
            updateProject(body, action) {
                dispatch(updateProject(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadProjectsById()
        }
    })
)(UpdateProjectsController);
