import React from 'react'
import { translate } from 'react-switch-lang'
import CustomTable from '../../../../share/customTable'
import { Button } from 'semantic-ui-react'

class ViewProjectStrategicObj extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { t, datas, viewFn, updateFn, deleteFn } = this.props
        // console.log(datas)
        const columns = [
            {
                name: t('settings.code'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.code ? row.code : '-'}</div>,
                sortable: true,
                width: '10vw'
            },
            {
                name: t('settings.nameTh'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameTh ? row.nameTh : '-'}</div>,
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.nameEn'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? row.nameEn : '-'}</div>,
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.descriptionTh'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.descriptionTh ? row.descriptionTh : '-'}</div>,
                sortable: true,
                width: '20vw'
            },
            {
                name: t('settings.descriptionEn'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.descriptionEn ? row.descriptionEn : '-'}</div>,
                sortable: true,
                width: '20vw'
            },
            {
                center: true,
                cell: (row) => (
                    <React.Fragment>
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
                <CustomTable canFilter={true} filterKey2={"code"} filterKey3={"nameTh"} filterKey4={"nameEn"} filterKey5={"descriptionTh"} filterKey6={"descriptionEn"}  columns={columns} datas={datas} />
            </React.Fragment>
        )
    }
}

ViewProjectStrategicObj.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewProjectStrategicObj)
