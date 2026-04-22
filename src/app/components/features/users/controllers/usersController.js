import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import { loadAllSocial } from '../../../../redux/actions/social'
import { loadUsers } from '../../../../redux/actions/users'
import { getUsers } from '../../../../redux/selectors/users'
import ViewUser from '../views/viewUser'
import { REQUEST_STATE } from '../../../../redux/types'
import { getAllSocial } from '../../../../redux/selectors/social'

class UsersController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/assetType/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/assetType/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/assetType/update/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: '' })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteAssetType(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllAssetType()
    }

    render() {
        const { allUser, allSocial } = this.props
        // const { isOpenConfirmModal } = this.state
        if (allUser === REQUEST_STATE) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <ViewUser datas={allUser} viewFn={this.viewFn} socials={allSocial} />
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
            allUser: getUsers(state),
            allSocial: getAllSocial(state)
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
            loadAllUser() {
                dispatch(loadUsers())
            },
            loadAllSocial() {
                dispatch(loadAllSocial())
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllUser()
            this.props.loadAllSocial()
        }
    })
)(UsersController)
