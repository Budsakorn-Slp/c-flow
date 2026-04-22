import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { Table } from 'semantic-ui-react'
import { translate } from 'react-switch-lang'
import { checkArrayAlready } from '../../../../constant'
import Icon from '@mdi/react'
import { mdiTrashCanOutline } from '@mdi/js'
class ITTableItem extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            dataList: [],
            headerList: []
        }
    }
    onChange = (e, i, total) => {
        const { code } = this.props
        let { name, value } = e.target
        if (name === 'reqQty') value = parseInt(value, 10)
        value = Math.min(value, total)
        this.props.onChangeValue(name, value, i)
    }
    deleteField = (i, code, id) => {
        this.props.deleteField(i, code, id)
    }
    render() {
        const { datas, canEdit, code } = this.props
        return (
            <Fragment>
                <div className="w-full pt-4 pb-4">
                    <Table unstackable className=" !border  !border-solid !border-gray-200">
                        <Table.Header>
                            <Table.Row className="text-xl">
                                <Table.HeaderCell width={2}>Code</Table.HeaderCell>
                                <Table.HeaderCell>Name</Table.HeaderCell>
                                <Table.HeaderCell width={4}>Description</Table.HeaderCell>
                                <Table.HeaderCell textAlign="center" width={2}>
                                    Cost
                                </Table.HeaderCell>
                                <Table.HeaderCell textAlign="center" width={2}>
                                    Qty.
                                </Table.HeaderCell>
                                <Table.HeaderCell textAlign="right" width={2}>
                                    Actions
                                </Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>

                        <Table.Body>
                            {checkArrayAlready(datas) ? (
                                datas.map((item, i) => {
                                    return (
                                        <Table.Row key={i} className="!cursor-pointer hover:!bg-gray-200 transition-all text-xl">
                                            <Table.Cell className="truncate" width={2}>
                                                {item.code}
                                            </Table.Cell>
                                            <Table.Cell className="truncate">{item.nameEn}</Table.Cell>
                                            <Table.Cell className="truncate" width={4}>
                                                {item.descriptionEn}
                                            </Table.Cell>
                                            <Table.Cell className="truncate" width={2} textAlign="center">
                                                {item.price}
                                            </Table.Cell>
                                            <Table.Cell className="truncate" width={2} textAlign="center">
                                                <input
                                                    onChange={(e) => this.onChange(e, i, item.totalInStock)}
                                                    type="number"
                                                    name="reqQty"
                                                    min={0}
                                                    max={item.totalInStock}
                                                    value={item.reqQty}
                                                    disabled={canEdit || code !== 'hw' || item.totalInStock === item.reqQty}
                                                />
                                                <div className="text-base text-gray-600">{`${item.totalInStock}   items in stock`}</div>
                                            </Table.Cell>
                                            <Table.Cell width={2} textAlign="right">
                                                <div className="flex items-center justify-end">
                                                    <Icon
                                                        path={mdiTrashCanOutline}
                                                        size={1.5}
                                                        className="cursor-pointer text-red-500"
                                                        onClick={!canEdit ? () => this.deleteField(i, code, item.id) : ''}
                                                        disabled={!canEdit}
                                                    />
                                                </div>
                                            </Table.Cell>
                                        </Table.Row>
                                    )
                                })
                            ) : (
                                <p className="text-center text-gray-400 py-6">No Data</p>
                            )}
                        </Table.Body>
                    </Table>
                </div>
            </Fragment>
        )
    }
}

export default translate(ITTableItem)
