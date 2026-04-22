import React from "react";
import { translate } from "react-switch-lang";
import CustomTable from "../../../share/customTable";
import { Button } from "semantic-ui-react";

class ViewFinanceCustomerEntertainType extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    render() {
        const { t, datas, viewFn, updateFn } = this.props
        // const langEn = getLanguage() === "en"
        const columns = [
            {
                name: t('settings.code'),
                selector: 'code',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.code ? row.code : '-'}</div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.runningPrefix'),
                selector: 'runningPrefix',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.runningPrefix ? row.runningPrefix : '-'}</div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.minUserLevelApproveAccept'),
                selector: 'minUserLevelApproveAccept',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.minUserLevelApproveAccept ? row.minUserLevelApproveAccept : '-'}</div>
                ),
                sortable: true,
                center: true,
                width: '10vw'
            },
            {
                name: t('settings.lastRunningItem'),
                selector: 'lastRunningItem',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.lastRunningItem ? row.lastRunningItem : '-'}</div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.fixApprovalUser'),
                selector: 'fixApprovalUser',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{Array.isArray(row.fixApprovalUser) ? row.fixApprovalUser.length : '0'}</div>
                ),
                sortable: true,
                center: true,
                width: '10vw'
            },
            {
                center: true,
                cell: (row) => (
                    <React.Fragment>
                        <Button className={"btnView"} icon={'eye'} onClick={() => viewFn(row.id)} />
                        <Button className={"btnEdit"} icon={'edit'} onClick={() => updateFn(row.id)} />
                    </React.Fragment>
                ),
                // width: '10vw'

            }
        ];
        return (
            <React.Fragment>
                <CustomTable filterKey={"code"} filterKey2={"runningPrefix"} canFilter={true} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }


}

ViewFinanceCustomerEntertainType.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewFinanceCustomerEntertainType)