import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewUserManage from "../views/viewUserManage";
import { loadAllUserWithInfo } from "../../../../../redux/actions/masterData/usersMasterDataAPI";
import { getUsers } from "../../../../../redux/selectors/users";
import { REQUEST_STATE } from "../../../../../redux/types";
import Loading from "../../loading";


class UserManageController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/approvalDocumentFlow`)
    }

    submitData = (body) => {
        this.props.updateDocumentApprovalFlow(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/approvalDocumentFlow/view/${res.data.id}`)
        }
    }

    render() {
        const { users, autoCreateBody, data, isView, isOkrSettings } = this.props
        console.log('data ของ userManage',data)


        // text.slice(3)    
        if (users === REQUEST_STATE) {
            return <Loading />
        }

        return (
            <React.Fragment>
                <div className="">

                    <ViewUserManage
                        usersData={users}
                        autoCreateBody={autoCreateBody}
                        data={data}
                        isView={isView}
                        isOkrSettings={isOkrSettings}
                    />
                </div>
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            users: getUsers(state)
        }),
        (
            dispatch,
            {
                history,
                match: {
                    params: { id }
                }
            }
        ) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadAllUserWithInfo() {
                dispatch(loadAllUserWithInfo())
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllUserWithInfo()
        }
    })
)(UserManageController)
