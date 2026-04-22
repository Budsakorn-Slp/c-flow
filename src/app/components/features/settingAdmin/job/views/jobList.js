/* eslint-disable no-useless-concat */
import React, { Component, Fragment } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import { t, translate } from 'react-switch-lang';
// import FavMenu from '../../share/menu/favMenu';
// import AllMenu from '../../share/menu/allMenu';
// import Announce from '../../share/announceList';
// import ProfileUser from '../../share/components/profile';
// import { CORE_API_ENDPOINT } from '../../../../../lib';
import CustomTable from '../../../share/customTable';
import ConfirmModal from '../../social/modalConfirmByForm';
import { Button,  Icon } from 'semantic-ui-react';

class JobManageView extends Component {
    constructor(props) {
        super(props);
        this.state = {
            // modalManageMenu: false
            isOpenConfirmDelete: false
        };
    }
    // openModalManageMenu = () => {
    //     this.setState({ modalManageMenu: true });
    // };
    // closeModalManageMenu = () => {
    //     this.setState({ modalManageMenu: false });
    // };
    // submitUpdate = (data) => {
    //     this.props.submitUpdate(data);
    // };
    // uploadProfile = (file) => {
    //     this.props.uploadProfile(file);
    // };
    onClickConfirm = () => {
        const { id } = this.state;

        this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete });
        window.alert('row id' + '{' + id + '}' + 'delete success fully');
    };
    onClickOpenModalDelete = (id) => {
        this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete, id: id });
    };
    toPageUpdatemenu = (id) => {
        this.props.toPageUpdatemenu(id);
    };
    toPageViewJob = (id) => {
        this.props.toPageViewJob(id);
    };
    render() {
        const { isOpenConfirmDelete } = this.state;
        const { datas, isEng } = this.props;
        // let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${userId}`;
        const columns = [
            {
                name: t('social.name'),

                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? (isEng ? row.nameEn : row.nameTh) : '-'}</div>
                ),
                sortable: true,
                width: '25vw'
            },
            {
                name: t('social.description'),
                selector: 'description',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.descriptionEn ? row.descriptionEn : row.descriptionTh}</div>
                ),
                sortable: true,
                width: '35vw'
            },
            {
                name: t('job.isActive'),
                selector: 'isActive',
                center: true,
                cell: (row) => (
                    <Button icon className="!bg-transparent">
                        <Icon name={row.isActive ? 'check' : 'close'} color={row.isActive ? 'green' : 'red'} />
                    </Button>
                ),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('job.isPermanent'),
                selector: 'isPermanent',
                center: true,
                cell: (row) => (
                    <Button icon className="!bg-transparent">
                        <Icon name={row.isPermanent ? 'check' : 'close'} color={row.isPermanent ? 'green' : 'red'} />
                    </Button>
                ),
                sortable: true,
                width: '10vw'
            },

            {
                name: '',
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button icon={'eye'} onClick={() => this.toPageViewJob(row.id)} disabled/>
                        <Button icon={'edit'} onClick={() => this.toPageUpdatemenu(row.id)} disabled/>
                        <Button icon={'trash bin'} onClick={() => this.onClickOpenModalDelete(row.id)} disabled/>
                    </React.Fragment>
                ),
                width: '15vw'
            }
        ];
        let yes = 'yes';
        let no = 'no';
        let conm = 'do you want to delete';
        return (
            <Fragment>
                {/* <div className="w-full">
                    <div className="flex justify-center h-full">
                        <ProfileUser userInfo={userInfo} imageUrl={imageUrl} submitUpdate={this.submitUpdate} uploadProfile={this.uploadProfile} />
                    </div>
                </div> */}
                {
                    <ConfirmModal
                        open={isOpenConfirmDelete}
                        isClose={false}
                        comfirmMessage={conm}
                        yesText={yes}
                        confirm={this.onClickConfirm}
                        noText={no}
                        close={this.onClickOpenModalDelete}
                    />
                }
                <CustomTable columns={columns} datas={datas} />
            </Fragment>
        );
    }
}

export default translate(JobManageView);
