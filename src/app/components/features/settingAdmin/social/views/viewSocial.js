import React from "react";
import { translate } from "react-switch-lang";
import CustomTable from "../../../share/customTable";
import { Button } from "semantic-ui-react";

class ViewSocial extends React.Component {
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
                name: t('settings.name'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.name ? row.name : '-'}</div>
                ),
                sortable: true,
                width: '25vw'
            }, {
                name: t('settings.refUrl'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.refUrl ? row.refUrl : '-'}</div>
                ),
                sortable: true,
                width: '25vw'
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
                <CustomTable canFilter={true} filterKey={"refUrl"} filterKey2={"name"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }


}

ViewSocial.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewSocial)