import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormProjectStrategicObj from "../views/viewFromProjectStrategicObj";
import HeaderForm from "../../../component/headerForm";
import { createProjectStrategicObj} from "../../../../../../redux/actions/masterData/ProjectStrategicObjAPI";


class CreateProjectStrategicObjController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/projectStrategicObj`)
    }

    submitData = (body) => {
        this.props.createProjectStrategicObj(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/projectStrategicObj/view/${res.data.id}`)
        }
    }

    render() {
        const { t } = this.props

        return (
            <React.Fragment>
                <HeaderForm/>
                <ViewFormProjectStrategicObj
                    title={t('common.create') + " " + t('ProjectStrategicObj')}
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

            createProjectStrategicObj(body, action) {
                dispatch(createProjectStrategicObj(body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {

        }
    })
)(CreateProjectStrategicObjController);
