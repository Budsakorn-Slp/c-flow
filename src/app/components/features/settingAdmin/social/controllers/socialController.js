import React from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { compose, lifecycle } from 'recompose';
// import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { translate } from 'react-switch-lang';
import { loadAllSocialAdmin, deleteSocial } from '../../../../../redux/actions/social';
import { getAllSocialAdmin } from '../../../../../redux/selectors/social';
import HeaderForm from "../../component/headerForm";
import ModalConfirmRemove from "../../component/modalConfirmRemove";
import ViewSocial from '../views/viewSocial'

class SocialController extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }
    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/social/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/social/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/social/update/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: "" })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deleteSocial(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllSocialAdmin()
    }

    render() {
        const { t, allSocial } = this.props;
        const { isOpenConfirmModal } = this.state
        console.log('allSocial', allSocial);
        // if (REQUEST_STATE !== allSocial) {
        //     return (
        //         <React.Fragment>
        //             <div className="!flex !justify-end !mb-4 ">
        //                 <Button circular icon="plus circle" content={t('common.create')} size="large" onClick={this.toPageCreateSocial} />
        //             </div>
        //             <SocialView
        //                 deleteSocial={this.deleteSocial}
        //                 datas={allSocial}
        //                 toPageUpdateSocial={this.toPageUpdateSocial}
        //                 toPageViewSocial={this.toPageViewSocial}
        //             />
        //         </React.Fragment>
        //     );
        // } else {
        //     return <React.Fragment></React.Fragment>;
        // }

        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + " " + t('menu.social')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                />
                <ViewSocial
                    datas={allSocial}
                    viewFn={this.viewFn}
                    updateFn={this.updateFn}
                    deleteFn={this.deleteFn}
                />
            </React.Fragment>
        )

    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            allSocial: getAllSocialAdmin(state)
        }),
        (dispatch) => ({
            loadAllSocialAdmin() {
                dispatch(loadAllSocialAdmin());
            },
            deleteSocial(id, actions) {
                dispatch(deleteSocial(id, actions));
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllSocialAdmin()
        }
    })
)(SocialController);
