import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import AnnouncementView from '../views/announcementView'
import { REQUEST_STATE } from '../../../../redux/types'
import 'react-toastify/dist/ReactToastify.css'
import { getLanguage } from 'react-switch-lang'
import { getTeamAnnounce } from '../../../../redux/selectors/team'
import { callTeamAnnounce } from '../../../../redux/actions/team'
class TeamController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            userId: null
        }
    }
    componentDidMount() {
        const id = this.props.match.params.id
        this.props.callTeamAnnounce(id)
    }
    onClickBack = () => {
        this.props.history.replace('/home')
    }
    render() {
        const { t, teamAnnounce } = this.props
        console.log('teamAnnounce', teamAnnounce)
        let isEnglish = getLanguage() === 'en'
        if (teamAnnounce !== REQUEST_STATE) {
            return (
                <React.Fragment>
                    <AnnouncementView
                        teamAnnounce={teamAnnounce}
                        onClickSelectTeam={this.onClickSelectTeam}
                        isEnglish={isEnglish}
                        onClickBack={this.onClickBack}
                    />
                </React.Fragment>
            )
        } else {
            return (
                <React.Fragment>
                    {' '}
                    <p className="text-center text-gray-400 py-6 w-full">{t('share.noData')}</p>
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
            teamAnnounce: getTeamAnnounce(state)
        }),
        (dispatch) => ({
            callTeamAnnounce(id) {
                dispatch(callTeamAnnounce(id))
            }
        })
    ),
    lifecycle({})
)(TeamController)
