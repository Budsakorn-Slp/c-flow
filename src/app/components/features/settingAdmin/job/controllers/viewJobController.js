import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { loadJobById } from "../../../../../redux/actions/job";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";
import { getJob } from "../../../../../redux/selectors/job";
import ViewFormJob from "../views/viewFormJob";


class ViewJobController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/job/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/job`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/PurchasePersonOption/update/${id}`)
    }

    render() {
        const { t, job, isLoading } = this.props
        console.log(this.props)
        if (job === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.jobOption')}

                    />
                    <ViewFormJob
                        title={t('common.view') + " " + t('menu.job')}
                        data={job}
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
            job: getJob(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadJobById() {
                dispatch(loadJobById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadJobById()
        }
    })
)(ViewJobController);
