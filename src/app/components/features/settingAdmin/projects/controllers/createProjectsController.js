import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormProjects from "../views/viewFormProjects";
import HeaderForm from "../../component/headerForm";
import { createProjects } from "../../../../../redux/actions/masterData/projectsAPI";


class CreateProjectsController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projects`)
    }

    submitData = (body) => {
        this.props.createProjects(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/projects/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm/>
                <ViewFormProjects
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

            createProjects(body, action) {
                dispatch(createProjects(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateProjectsController);
