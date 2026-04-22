import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import TopNavbarSetting from './topNavbarSetting';

class LayoutPD extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    redirect = () => {
        window.location.replace('/pdOnGoingJob');
    };
    logout = () => {
        window.alert('LOGOUT!!!!!!');
    };
    render() {
        return (
            <React.Fragment>
                <div className="layoutMasterWebsite h-screen overflow-hidden">
                    <div className="w-full   py-8 px-8  ">
                        <div>
                            <TopNavbarSetting logout={this.logout} />
                        </div>
                        {/* <div className="pt-4 h-fit relative component-class">{Component && <Component fullname={fullname} />}</div> */}
                    </div>

                    {/* <div className="headerSection">
                      <p className="headerText">{cookies && `${cookies.stationName ? decodeBase64(cookies.stationName) : ""}`} </p>
                  </div> */}
                    {/* <div className="contentSection">{Component && <Component />}</div> */}
                </div>
            </React.Fragment>
        );
    }
}

export default compose(
    withRouter,
    connect(
        (state, props) => ({}),
        (dispatch, { history }) => ({})
    ),
    lifecycle({
        componentDidMount() {
            let vh = window.innerHeight * 0.01;
            // Then we set the value in the --vh custom property to the root of the document
            document.documentElement.style.setProperty('--vh', `${vh}px`);

            window.addEventListener('resize', () => {
                // We execute the same script as before
                let vh = window.innerHeight * 0.01;
                document.documentElement.style.setProperty('--vh', `${vh}px`);
            });
        },
        componentWillUnmount() {
            window.removeEventListener('resize', () => {
                let vh = window.innerHeight * 0.01;
                document.documentElement.style.setProperty('--vh', `${vh}px`);
            });
        }
    })
)(LayoutPD);
