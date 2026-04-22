import React from 'react'
import { translate } from 'react-switch-lang'
import CustomTable from '../../../share/customTable'
import { Button } from 'semantic-ui-react'

class ViewTeam extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { t, datas, updateImageFn, viewFn, updateFn, deleteFn } = this.props
        // const langEn = getLanguage() === "en"
        const columns = [
            {
                name: t('settings.nameEn'),
                selector: 'nameEn',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? row.nameEn : '-'}</div>,
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.nameTh'),
                selector: 'nameTh',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameTh ? row.nameTh : '-'}</div>,
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.costCenterId'),
                selector: 'costCenterId',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.costCenterId ? row.costCenterId : '-'}</div>,
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.location'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.location ? row.location : '-'}</div>,
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.email'),
                selector: 'email',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.email ? row.email : '-'}</div>,
                sortable: true
            },
            // {
            //     name: t('settings.isPerson'),
            //     selector: 'name',
            //     cell: (row) => (

            //         row.isPerson ?
            //             <Icon name={"check"} color="green" />
            //             :
            //             <Icon name={"delete"} color="red" />

            //     ),
            //     sortable: true,
            //     center: true,
            //     width: '5vw'
            // },
            {
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className={'btnView marginRight'} icon={'images'} onClick={() => updateImageFn(row.id)} />
                        <Button className={'btnView'} icon={'eye'} onClick={() => viewFn(row.id)} />
                        <Button className={'btnEdit'} icon={'edit'} onClick={() => updateFn(row.id)} />
                        <Button className={'btnDelete'} icon={'trash bin'} onClick={() => deleteFn(row.id)} />
                    </React.Fragment>
                )
                // width: '10vw'
            }
        ]
        return (
            <React.Fragment>
                <CustomTable canFilter={true} filterKey={"email"} filterKey2={"nameEn"} filterKey3={"nameTh"} filterKey4={"location"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }
}

ViewTeam.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewTeam)
