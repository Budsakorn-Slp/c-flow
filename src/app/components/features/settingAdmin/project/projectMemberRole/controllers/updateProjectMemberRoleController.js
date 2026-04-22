import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../../component/headerForm";
import { REQUEST_STATE } from "../../../../../../redux/types";
import { getProjectMemberRole } from "../../../../../../redux/selectors/masterData/projectMemberRole";
import { loadProjectMemberRoleById, updateProjectMemberRole } from "../../../../../../redux/actions/masterData/projectMemberRoleAPI";
import ViewFormProjectMemberRole from "../views/viewFromProjectMemberRole";
import { getLoading } from "../../../../../../redux/selectors/selectorCallAPI";


class UpdateProjectsMemberRoleController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/projectMemberRole/view/${id}`)
    }

    updateFn = (body) => {
        this.props.updateProjectMemberRole(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/projectMemberRole/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projectMemberRole`)
    }

    render() {
        const { t, ProjectMemberRole, isLoading } = this.props
        if (ProjectMemberRole === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm/>
                    <ViewFormProjectMemberRole
                        title={t('common.update') + " " + t('ProjectMemberRple')}
                        data={ProjectMemberRole}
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
            projectMemberRole: getProjectMemberRole(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadProjectMemberRoleById() {
                dispatch(loadProjectMemberRoleById(id))
            },
            updateProjectMemberRole(body, action) {
                dispatch(updateProjectMemberRole(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadProjectMemberRoleById()
        }
    })
)(UpdateProjectsMemberRoleController);
