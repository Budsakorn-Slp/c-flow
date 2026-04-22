import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { Form, Table } from 'semantic-ui-react'
import { checkArrayAlready } from '../../../../constant'
class ApprovalFlowTable extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalManageMenu: false,
            reqUserId: '',
            agencyCode: '',
            agency: '',
            isDefault: true,
            userOptions: []
        }
    }
    render() {
        const { t, approvalFlow } = this.props
        return (
            <Fragment>
                <div className="flex justify-center w-full ">
                    <div className="doc-card mt-4">
                        <label className="">Approval Flow</label>
                        <Form.Group className={`!border !rounded-md !mx-[1px]`}>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.HeaderCell>{t('generalAdmin.sequence')}</Table.HeaderCell>
                                        <Table.HeaderCell>{t('generalAdmin.employeeCode')}</Table.HeaderCell>
                                        <Table.HeaderCell>{t('generalAdmin.fullName')}</Table.HeaderCell>
                                    </Table.Row>
                                </Table.Header>
                                {checkArrayAlready(approvalFlow) ? (
                                    approvalFlow.map((s, i) => {
                                        return (
                                            <Table.Body key={i}>
                                                <Table.Row>
                                                    <Table.Cell>{i + 1}</Table.Cell>
                                                    <Table.Cell>{s.user ? s.user.empId : ''}</Table.Cell>
                                                    <Table.Cell>{s.user ? s.user.fullNameTH : ''}</Table.Cell>
                                                </Table.Row>
                                            </Table.Body>
                                        )
                                    })
                                ) : (
                                    <React.Fragment>
                                        <p className="text-center py-2 text-gray-400">{t('share.noData')}</p>
                                    </React.Fragment>
                                )}
                            </Table>
                        </Form.Group>
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(ApprovalFlowTable)
