/* eslint-disable no-unused-vars */
import React from "react";
import { withRouter } from 'react-router-dom';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { connect } from 'react-redux';
import ViewFormCountry from "../views/viewFormCountry";
import HeaderForm from "../../component/headerForm";
import { REQUEST_STATE } from "../../../../../redux/types";
import { getCountry } from "../../../../../redux/selectors/masterData/country";
import { loadCountryById } from "../../../../../redux/actions/masterData/countryAPI";
import { getLoading } from "../../../../../redux/selectors/selectorCallAPI";


class ViewCountryController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/country/view/${id}`)
    }

    backFn = () => {
        this.props.history.replace(`/adminSetting/country`)
    }


    deleteFn = (id) => {
        // this.props.history.replace(`/adminSetting/country/update/${id}`)
    }

    render() {
        const { t, masterCountry, isLoading, match: { params: { id } } } = this.props
        console.log(this.props)
        if (masterCountry === REQUEST_STATE || isLoading) {
            return <React.Fragment />
        } else {
            return (
                <React.Fragment>
                    <HeaderForm
                    // title={t('common.view') + " " + t('menu.country')}

                    />
                    <ViewFormCountry
                        title={t('common.view') + " " + t('menu.country')}
                        data={masterCountry}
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
            masterCountry: getCountry(state),
            isLoading: getLoading(state)
        }),
        (dispatch, { history, match: { params: { id } } }) => ({
            // loadAllOutSiteType() {
            //     dispatch((loadAllOutSiteType()));
            // },
            loadCountryById() {
                dispatch(loadCountryById(id))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadCountryById()
        }
    })
)(ViewCountryController);
