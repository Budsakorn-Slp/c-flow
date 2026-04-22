import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { translate } from 'react-switch-lang';
import { compose, lifecycle } from 'recompose';
import { Image } from 'semantic-ui-react';
import { LogoCFlow } from '../../features/config';
// import menuLists from '../../../constant';
class TopNavbarSetting extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            animationMenu: 'slide left',
            animation: 'fade up',
            duration: 400,
            open: false,
            openMenu: false,
            ArrTest: [
                {
                    name: 'Tanadol K.'
                }
            ]
        };
    }
    handleClick = () => this.setState((prevState) => ({ open: !prevState.open }));
    handleClickMenu = () => this.setState((prevState) => ({ openMenu: !prevState.open }));
    handleClose = () => this.setState({ open: false });
    handleCloseMenu = () => {
        this.setState({ openMenu: false });
    };
    // handleItemClick = (name) => {
    //     console.log('name', name);
    //     if (name === 'Sign out') {
    //         this.logout();
    //     }
    // };
    handleItemClickProFile = (name, path) => {
        this.setState({ activeItem: path });
        this.props.history.replace(path);
        if (this.props.handleCloseMenu) {
            this.props.handleCloseMenu();
        }
        if (name === 'Sign out') {
            this.logout();
        }
    };
    onClickLogout = () => {
        this.props.logout();
    };
    onChange = (e, { text, value }) => {
        console.log(7777);
        this.setState({ [text]: value });
    };

    render() {

        return (
            <React.Fragment>
                <div className="px-10 ">
                    <div className="h-28 pb-8 w-full !mt-8 !flex !justify-between">
                        <div className="w-1/2 ">
                            <Image src={LogoCFlow} />
                        </div>
                        <div className=" !flex !justify-end">
                            <div className=" !divide-x  !flex !justify-end">
                                <div className=" !flex !items-center text-3xl text-black pr-10">Tanadol K.</div>
                                <div className="pl-10 !flex !items-center">
                                    <h2 className="  text-3xl text-slate-600 !cursor-pointer hover:text-black" onClick={this.onClickLogout}>
                                        Log out <hr className="!border border-slate-600 hover:border-black" />
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <hr className="!border border-slate-800 " /> */}
            </React.Fragment>
        );
    }
}
export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({})
    ),
    lifecycle({
        componentDidMount() {}
    })
)(TopNavbarSetting);
