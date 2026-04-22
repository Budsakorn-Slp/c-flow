import React from 'react'
import { translate } from 'react-switch-lang'
import CustomTable from '../../../share/customTable'
import { Button, Icon } from 'semantic-ui-react'

class ViewJob extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { t, datas, viewFn, updateFn, deleteFn } = this.props
        // const langEn = getLanguage() === "en"
        const columns = [
            {
                name: t('settings.nameEn'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? row.nameEn : '-'}</div>,
                sortable: true,
                width: '25vw'
            },
            {
                name: t('settings.nameTh'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameTh ? row.nameTh : '-'}</div>,
                sortable: true,
                width: '25vw'
            },
            {
                name: t('settings.salaryRange'),
                selector: 'name',
                cell: (row) => <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.salaryRange ? row.salaryRange : '-'}</div>,
                sortable: true,
                center: true,
                width: '25vw'
            },
            {
                name: t('settings.isPermanent'),
                selector: 'name',
                cell: (row) => (
                    row.isPermanent ?
                        <Icon name={"check"} color="green" />
                        :
                        <Icon name={"delete"} color="red" />

                ),
                sortable: true,
                center: true,
                width: '5vw'
            },
            {
                name: t('settings.isActive'),
                selector: 'name',
                cell: (row) => (
                    row.isActive ?
                        <Icon name={"check"} color="green" />
                        :
                        <Icon name={"delete"} color="red" />

                ),
                sortable: true,
                center: true,
                width: '5vw'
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
                <CustomTable canFilter={true} filterKey={"salaryRange"} filterKey2={"nameEn"} filterKey3={"nameTh"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }
}

ViewJob.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewJob)
