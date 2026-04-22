import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormProjects from "../views/viewFormProjects";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getProject } from "../../../../../redux/selectors/masterData/projects";
import { loadProjectsById } from "../../../../../redux/actions/masterData/projectsAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewProjectsController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/project/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projects`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/FinanceWithdrawType/update/${id}`)
    }

    render() {
        const { t, projects, isLoading } = this.props
        console.log(this.props)
        if (projects === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.financeWithdrawType')}

                    />
                    <ViewFormProjects
                        title={t('common.view') + " " + t('menu.projects')}
                        data={projects}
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
            projects: getProject(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadProjectsById() {
                dispatch(loadProjectsById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadProjectsById()
        }
    })
)(ViewProjectsController);
