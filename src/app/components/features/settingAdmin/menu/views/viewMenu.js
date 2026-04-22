import React from "react";
import { translate, getLanguage } from "react-switch-lang";
import CustomTable from "../../../share/customTable";
import { Button, Icon } from "semantic-ui-react";

class ViewMenu extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    render() {
        const { t, datas, viewFn, updateFn, deleteFn } = this.props
        const langEn = getLanguage() === "en"
        const columns = [
            {
                name: t('settings.nameEn'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameEn ? row.nameEn : '-'}</div>
                ),
                sortable: true,
                width: '20vw'
            },
            {
                name: t('settings.nameTh'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.nameTh ? row.nameTh : '-'}</div>
                ),
                sortable: true,
                width: '20vw'
            },
            {
                name: t('settings.menuType'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.menuType && row.menuType.nameEn && row.menuType.nameTh ? langEn ? row.menuType.nameEn : row.menuType.nameTh : '-'}</div>
                ),
                sortable: true,
                width: '15vw'
            },
            {
                name: t('settings.redirectUrl'),
                selector: 'name',
                cell: (row) => (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.redirectUrl ? row.redirectUrl : '-'}</div>
                ),
                sortable: true
            },
            {
                name: t('settings.canFav'),
                selector: 'name',
                cell: (row) => (

                    row.canFav ?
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
                <CustomTable canFilter={true} filterKey={"redirectUrl"} filterKey2={"nameEn"} filterKey3={"nameTh"} columns={columns} datas={datas} />
            </React.Fragment>
        )
    }


}

ViewMenu.defaultProps = {
    viewFn: false,
    updateFn: false,
    deleteFn: false
}
export default translate(ViewMenu)