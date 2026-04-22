import React from "react";
import { translate } from "react-switch-lang";
import CustomTable from "../../../share/customTable";
import { Button, Icon } from "semantic-ui-react";

class ViewVender extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    render() {
        const { t, datas, viewFn, updateFn, deleteFn } = this.props
        // const langEn = getLanguage() === "en"
        const columns = [
            {
                name: t('settings.code'),
                selector: 'code',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.code ? row.code : '-'}</div>
                ),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('settings.fullnameEn'),
                selector: 'fullnameEn',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.fullnameEn ? row.fullnameEn : '-'}</div>
                ),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('settings.fullnameTh'),
                selector: 'fullnameTh',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.fullnameTh ? row.fullnameTh : '-'}</div>
                ),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('settings.taxId'),
                selector: 'taxId',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.taxId ? row.taxId : '-'}</div>
                ),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('settings.isPerson'),
                selector: 'isPerson',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.isPerson ? row.isPerson : '-'}</div>
                ),
                sortable: true,
                width: '10vw'
            },
            {
                name: t('settings.isCashPayment'),
                selector: 'name',
                cell: (row) => (
                    row.isCashPayment ?
                        <Icon name={"check"} color="green" />
                        :
                        <Icon name={"delete"} color="red" />
                ),
                sortable: true,
                width: '10vw'
            },
            {
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className={"btnView"} icon={'eye'} onClick={() => viewFn(row.id)} />
                        <Button className={"btnEdit"} icon={'edit'} onClick={() => updateFn(row.id)} />
                        <Button className={"btnDelete"} icon={'trash bin'} onClick={() => deleteFn(row.id)} />
                    </React.Fragment>
                ),
                // width: '10vw'

            }
        ];
        return (
            <React.Fragment>
                <CustomTable canFilter={true} filterKey={"code"} filterKey2={"fullnameEn"} filterKey3={"fullnameTh"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }


}

ViewVender.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewVender)