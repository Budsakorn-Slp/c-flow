import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormProjectMemberRole from "../views/viewFromProjectMemberRole";
import HeaderForm from "../../../component/headerForm";
import { REQUEST_STATE } from "../../../../../../redux/types";
import { getProjectMemberRole } from "../../../../../../redux/selectors/masterData/projectMemberRole";
import { loadProjectMemberRoleById } from "../../../../../../redux/actions/masterData/projectMemberRoleAPI";
import { getLoading } from "../../../../../../redux/selectors/selectorCallAPI";


class ViewProjectsMemberRoleController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/projectMemberRole/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projectMemberRole`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceWithdrawType/update/${id}`)
    }

    render() {
        const { t, projectMemberRole, isLoading } = this.props
        console.log(this.props)
        if (projectMemberRole === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.financeWithdrawType')}

                    />
                    <ViewFormProjectMemberRole
                        title={t('common.view') + " " + t('menu.projectMemberRole')}
                        data={projectMemberRole}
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
            projectMemberRole: getProjectMemberRole(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadProjectMemberRoleById() {
                dispatch(loadProjectMemberRoleById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadProjectMemberRoleById()
        }
    })
)(ViewProjectsMemberRoleController);
