import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormProjectMemberRole from "../views/viewFromProjectMemberRole";
import HeaderForm from "../../../component/headerForm";
import { createProjectMemberRole } from "../../../../../../redux/actions/masterData/projectMemberRoleAPI";


class CreateProjectsMemberRoleController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projectMemberRole`)
    }

    submitData = (body) => {
        this.props.createProjectMemberRole(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/projectMemberRole/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm/>
                <ViewFormProjectMemberRole
                    title={t('common.create') + " " + t('Project')}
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

            createProjectMemberRole(body, action) {
                dispatch(createProjectMemberRole(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateProjectsMemberRoleController);
