import React from 'react'
import { Button, Grid, Image } from 'semantic-ui-react'
import { t, translate } from 'react-switch-lang'
import CustomTable from './../../../share/customTable'
import ConfirmModal from '../modalConfirmByForm'
import { CORE_API_ENDPOINT } from '../../../../../../lib'
class SocialViews extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isOpenConfirmDelete: false
        }
    }
    onClickConfirm = () => {
        const { id } = this.state
        this.props.deleteSocial(id)
        // this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete });
        // window.alert('row id' + '{' + id + '}' + 'delete success fully');
    }
    onClickOpenModalDelete = (id) => {
        console.log(id)
        this.setState({ isOpenConfirmDelete: !this.state.isOpenConfirmDelete, id: id })
    }
    toPageUpdateSocial = (id) => {
        this.props.toPageUpdateSocial(id)
    }
    toPageViewSocial = (id) => {
        this.props.toPageViewSocial(id)
    }
    callImageSocial = (id) => {
        console.log('idididid', id)
        let image = CORE_API_ENDPOINT + '/image/social/' + id
        console.log('image', image)
        return image
    }
    render() {
        const { datas } = this.props
        const { isOpenConfirmDelete } = this.state
        const columns = [
            {
                name: t('social.name'),

                selector: 'name',
                cell: (row) => (row.name ? row.name : '-'),
                sortable: true
            },
            {
                name: t('social.description'),
                selector: 'description',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.description ? row.description : '-'}</div>,
                sortable: true,

                width: '20vw'
            },
            {
                name: t('social.imageIcon'),
                center: true,
                selector: 'base64',
                cell: (row) => <div>{row.id ? <Image src={this.callImageSocial(row.id)} size="mini" /> : '-'}</div>,
                sortable: true,

                width: '200px'
            },

            {
                name: '',
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className="" icon={'eye'} onClick={() => this.toPageViewSocial(row.id)} disabled />
                        <Button className="" icon={'edit'} onClick={() => this.toPageUpdateSocial(row.id)} disabled />
                        <Button className="" icon={'trash bin'} onClick={() => this.onClickOpenModalDelete(row.id)} />
                    </React.Fragment>
                ),
                width: '20vw'
            }
        ]
        let yes = 'yes'
        let no = 'no'
        let conm = 'do you want to delete'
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
        )
    }
}

export default translate(SocialViews)
