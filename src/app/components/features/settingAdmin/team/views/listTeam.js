/* eslint-disable no-useless-concat */
import React from 'react';
import { Button, Grid } from 'semantic-ui-react';
import { t, translate } from 'react-switch-lang';
import CustomTable from './../../../share/customTable';
import ConfirmModal from '../../social/modalConfirmByForm';

class ListTeam extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpenConfirmDelete: false
        };
    }
    toPageUpdateTeam = (id) => {
        this.props.toPageUpdateTeam(id);
    };
    toPageViewTeam = (id) => {
        this.props.toPageViewTeam(id);
        // console.log(1234);
    };
    onClickOpenModalDelete = (id) => {
        this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete, id: id });
    };

    onClickConfirm = () => {
        const { id } = this.state;

        this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete });
        window.alert('row id' + '{' + id + '}' + 'delete success fully');
    };
    render() {
        const { datas } = this.props;
        const { isOpenConfirmDelete } = this.state;
        let isEng = true;
        const columns = [
            {
                name: t('social.name'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {isEng ? (row.nameEn ? row.nameEn : 'ไม่พบข้อมูล') : row.nameTh ? row.nameTh : 'ไม่พบข้อมูล'}
                    </div>
                ),
                sortable: true,
                width: '20vw'
            },
            {
                name: t('teams.email'),
                selector: 'description',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.email ? row.email : 'ไม่พบข้อมูล'}</div>,
                sortable: true,

                width: '20vw'
            },
            {
                name: t('social.description'),
                selector: 'description',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {isEng ? (row.descriptionEn ? row.descriptionEn : 'ไม่พบข้อมูล') : row.descriptionTh ? row.descriptionTh : 'ไม่พบข้อมูล'}
                    </div>
                ),
                sortable: true,

                width: '20vw'
            },
            {
                name: t('teams.location'),
                selector: 'description',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.location ? row.location : 'ไม่พบข้อมูล'}</div>,
                sortable: true,

                width: '20vw'
            },

            {
                name: '',
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className="" icon={'eye'} onClick={() => this.toPageViewTeam(row.id)} disabled />
                        <Button className="" icon={'edit'} onClick={() => this.toPageUpdateTeam(row.id)} disabled />
                        <Button className="" icon={'trash bin'} onClick={() => this.onClickOpenModalDelete(row.id)} disabled />
                    </React.Fragment>
                ),
                width: '15vw'
            }
        ];
        let yes = 'yes';
        let no = 'no';
        let conm = 'do you want to delete';
        return (
            <React.Fragment>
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

                <Grid.Row>
                    <Grid.Column>
                        <CustomTable columns={columns} datas={datas} />
                    </Grid.Column>
                </Grid.Row>
            </React.Fragment>
        );
    }
}

export default translate(ListTeam);
