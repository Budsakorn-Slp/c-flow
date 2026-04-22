import React from "react";
import { translate } from "react-switch-lang";
import CustomTable from "../../../share/customTable";
import { Button } from "semantic-ui-react";
import { convertUnitMoney } from "../../../../../share/constant";

class ViewAsset extends React.Component {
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
                name: t('settings.nameEn'),
                selector: 'nameEn',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? row.nameEn : '-'}</div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.nameTh'),
                selector: 'nameTh',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameTh ? row.nameTh : '-'}</div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.price'),
                selector: 'price',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.price ? convertUnitMoney("money", row.price) : '-'}</div>
                ),
                sortable: true,
                right: true,
                width: '10vw'
            },
            {
                name: t('settings.totalInStock'),
                selector: 'totalInStock',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.totalInStock ? convertUnitMoney("money", row.totalInStock) : '-'}</div>
                ),
                sortable: true,
                right: true,
                width: '10vw'
            },
            {
                name: t('settings.totalUsed'),
                selector: 'totalUsed',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.totalUsed ? convertUnitMoney("money", row.totalUsed) : '-'}</div>
                ),
                sortable: true,
                right: true,
                width: '10vw'
            },
            {
                name: t('settings.canUse'),
                selector: 'canUse',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.canUse ? convertUnitMoney("money", row.canUse) : '-'}</div>
                ),
                sortable: true,
                right: true,
                width: '10vw'
            },
            {
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className={"btnView"} icon={'user'} onClick={() => viewFn(row.id)} />
                        <Button className={"btnEdit"} icon={'edit'} onClick={() => updateFn(row.id)} />
                        <Button className={"btnDelete"} icon={'trash bin'} onClick={() => deleteFn(row.id)} />
                    </React.Fragment>
                ),

            }
        ];
        return (
            <React.Fragment>
                <CustomTable canFilter={true} filterKey={"code"} filterKey2={"nameEn"} filterKey3={"nameTh"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }


}

ViewAsset.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewAsset)