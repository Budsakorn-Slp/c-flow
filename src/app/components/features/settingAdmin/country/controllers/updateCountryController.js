import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import HeaderForm from '../../component/headerForm'
import { REQUEST_STATE } from '../../../../../redux/types'
import {
    loadCountryById,
    updateCountry
} from '../../../../../redux/actions/masterData/countryAPI'
import ViewFormCountry from '../views/viewFormCountry'
import { getLoading } from '../../../../../redux/selectors/selectorCallAPI'
import { getCountry } from '../../../../../redux/selectors/masterData/country'

class UpdateCountryController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/country/view/${id}`)
    }

    // updateFn = (id) => {
    //     this.props.history.replace(`/adminSetting/country/update/${id}`)
    // }

    updateFn = (body) => {
        this.props.updateCountry(body, this.doAction)
    }

    doAction = (res) => {
        if (res && res.result) {
            this.props.history.replace(`/adminSetting/country/view/${res.data.id}`)
        }
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/country`)
    }

    render() {
        const { t, masterCountry, isLoading } = this.props
        if (masterCountry === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.update') + " " + t('menu.country')}
                    />
                    <ViewFormCountry
                        title={t('common.update') + ' ' + t('menu.country')}
                        data={masterCountry}
                        submitData={this.updateFn}
                        backFn={this.backFn}
                        isUpdate={true}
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
            masterCountry: getCountry(state),
            isLoading: getLoading(state)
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
            loadCountryById() {
                dispatch(loadCountryById(id))
            },
            updateCountry(body, action) {
                dispatch(updateCountry(id, body, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCountryById()
        }
    })
)(UpdateCountryController)
