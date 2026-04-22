import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import UserInTeamView from '../views/userInTeamView'
import { loadUserInTeam } from '../../../../redux/actions/users'
import { getUserInTeams } from '../../../../redux/selectors/users'
import { REQUEST_STATE } from '../../../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
import { loadAllSocial } from '../../../../redux/actions/social'
import { getAllSocial } from '../../../../redux/selectors/social'
class TeamController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            teamID: null,
            dataMemberUpdate: []
        }
    }
    componentDidMount() {
        let id = this.props.match.params.id
        this.setState({ teamID: id })
        this.props.loadUserInTeam(id, this.successCallUser)
        this.props.loadAllSocial()
    }
    onClickBack = () => {
        this.props.history.replace('/team')
    }
    successCallUser = (callBack) => {
        const { result, data } = callBack
        if (result && data) {
            this.setState({ dataMemberUpdate: data })
        }
    }
    render() {
        const { dataMembers, allSocial } = this.props
        const { dataMemberUpdate } = this.state
        if (dataMembers === REQUEST_STATE || allSocial === REQUEST_STATE || Object.keys(dataMemberUpdate).length === 0) {
            return <React.Fragment></React.Fragment>
        } else {
            return (
                <React.Fragment>
                    <UserInTeamView onClickBack={this.onClickBack} dataMembers={dataMemberUpdate} teamID={this.state.teamID} socials={allSocial} />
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
            dataMembers: getUserInTeams(state),
            allSocial: getAllSocial(state)
        }),
        (dispatch) => ({
            loadUserInTeam(id, actions) {
                dispatch(loadUserInTeam(id, actions))
            },
            loadAllSocial() {
                dispatch(loadAllSocial())
            }
        })
    ),
    lifecycle({})
)(TeamController)
