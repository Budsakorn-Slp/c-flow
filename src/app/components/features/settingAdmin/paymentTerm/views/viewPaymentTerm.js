import React from "react";
import { translate } from "react-switch-lang";
import CustomTable from "../../../share/customTable";
import { Button } from "semantic-ui-react";

class ViewPaymentTerm extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    render() {
        const { t, datas, viewFn, updateFn, deleteFn ,isCanAction} = this.props
        // const langEn = getLanguage() === "en"
        const columns = [
            {
                name: t('settings.code'),
                selector: 'code',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.code ? row.code : '-'}</div>
                ),
                sortable: true,
                width: '25vw'
            }, {
                name: t('settings.nameEn'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? row.nameEn : '-'}</div>
                ),
                sortable: true,
                width: '25vw'
            },
            {
                name: t('settings.nameTh'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameTh ? row.nameTh : '-'}</div>
                ),
                sortable: true,
                width: '25vw'
            },
            {
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className={"btnView"} icon={'eye'} onClick={() => viewFn(row.id)} />
                        <Button className={"btnEdit"} icon={'edit'} onClick={() => updateFn(row.id)} disabled={!isCanAction}/>
                        <Button className={"btnDelete"} icon={'trash bin'} onClick={() => deleteFn(row.id)} disabled={!isCanAction}/>
                    </React.Fragment>
                ),
                // width: '10vw'

            }
        ];
        return (
            <React.Fragment>
                <CustomTable canFilter={true} filterKey={"code"} filterKey2={"nameEn"} filterKey3={"nameTh"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }


}

ViewPaymentTerm.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false,
    isCanAction: false
}
export default translate(ViewPaymentTerm)