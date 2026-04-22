/* eslint-disable no-useless-concat */
import React, { Component, Fragment } from 'react'
import CustomTable from '../../../share/customTable'
import { Button, Grid } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
class UserManageView extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            isOpenConfirmDelete: false
        }
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true })
    }
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false })
    }
    submitUpdate = (data) => {
        this.props.submitUpdate(data)
    }
    uploadProfile = (file) => {
        this.props.uploadProfile(file)
    }
    onClickConfirm = () => {
        const { empId } = this.state

        this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete })
        window.alert('row empId' + '{' + empId + '}' + 'delete success fully')
        this.props.deleteUser()
    }
    onClickOpenModalDelete = (empId) => {
        this.props.deleteUser(empId)
    }
    toPageUpdateUser = (id) => {
        this.props.toPageUpdateUser(id)
    }
    toPageViewUser = (id) => {
        this.props.toPageViewUser(id)
    }
    render() {
        // const { modalManageMenu } = this.state;
        // const { userInfo, userId } = this.props;
        // let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${userId}`;
        const { t, datas, viewFn, stopFn, updateFn, isCanAction } = this.props
        const columns = [
            {
                name: t('user.empId'),

                selector: 'empId',
                cell: (row) => (row.empId ? row.empId : '-'),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('user.fullname') + '(' + t('user.en') + ')',
                selector: 'fullName',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {row.firstNameTH ? row.firstNameEN + '       ' + row.lastNameEN : '-'}
                    </div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('user.fullname') + '(' + t('user.th') + ')',
                selector: 'fullName',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {row.firstNameTH ? row.firstNameTH + '       ' + row.lastNameTH : '-'}
                    </div>
                ),
                sortable: true,
                width: '15vw'
            },

            {
                name: t('user.email'),
                selector: 'Email',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.email ? row.email : '-'}</div>,
                sortable: true,
                width: '20vw'
            },
            {
                name: t('user.tel'),
                center: true,
                selector: 'tel',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.tel ? row.tel : '-'}</div>,
                sortable: true,
                width: '20vw'
            },

            {
                name: '',
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className={'btnView'} icon={'eye'} onClick={() => viewFn(row.id)} />
                        <Button className={'btnView marginLeft'} icon={'stop circle'} onClick={() => stopFn(row.id)} disabled={!isCanAction} />
                        <Button className={'btnEdit'} icon={'edit'} onClick={() => updateFn(row.id)} disabled={!isCanAction} />
                    </React.Fragment>
                ),
                width: '15vw'
            }
        ]
        return (
            <Fragment>
                <div className="w-full">
                    <div className="flex justify-center h-full">
                        <Grid.Row>
                            <Grid.Column>
                                <CustomTable
                                    canFilter={true}
                                    filterKey={'empId'}
                                    filterKey2={'firstNameEN'}
                                    filterKey3={'firstNameTH'}
                                    filterKey4={'email'}
                                    columns={columns}
                                    datas={datas}
                                />
                            </Grid.Column>
                        </Grid.Row>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(UserManageView)
