import React from 'react';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import ViewFormSocial from '../views/viewFormSocial';
import { callGetSocialById } from '../../../../../redux/actions/social';
import { getSocialByID } from '../../../../../redux/selectors/social';
import { REQUEST_STATE } from '../../../../../redux/types';
class ViewSocialController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {

        };
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/social/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/social`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/currency/update/${id}`)
    }

    render() {
        const { t, socialById, match: { params: { id } } } = this.props
        console.log('socialById', socialById)
        if (socialById === REQUEST_STATE || id !== socialById.id) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <ViewFormSocial
                        title={t('common.view') + ' ' + t('menu.social')}
                        data={socialById}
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
            socialById: getSocialByID(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            callGetSocialById(action) {
                dispatch(callGetSocialById(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.callGetSocialById()
        }
    })
)(ViewSocialController);
