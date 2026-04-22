import React, { Component, Fragment } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import { translate } from 'react-switch-lang';
import ProfileUser from '../../share/components/profile';
import { CORE_API_ENDPOINT } from '../../../../../lib';
class ProfileView extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalManageMenu: false
        };
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true });
    };
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false });
    };
    submitUpdate = (data) => {
        this.props.submitUpdate(data);
    };
    uploadProfile = (file) => {
        this.props.uploadProfile(file);
    };
    submitUpdateSocial = (body) => {
        this.props.submitUpdateSocial(body);
    };
    render() {
        const { userInfo, allSocial,userImg,allUser } = this.props;

        return (
            <Fragment>
                <div className="w-full">
                    <div className="flex justify-center h-full">
                        <ProfileUser
                            allSocial={allSocial}
                            coreApi={CORE_API_ENDPOINT}
                            userInfo={userInfo}
                            userImg={userImg}
                            submitUpdate={this.submitUpdate}
                            uploadProfile={this.uploadProfile}
                            submitUpdateSocial={this.submitUpdateSocial}
                            allUser={allUser}
                        />
                    </div>
                </div>
            </Fragment>
        );
    }
}

export default translate(ProfileView);
