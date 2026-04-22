import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'

class HomeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            countryOptions: [
                { key: 'example11', value: 'example11', text: 'example1.1' },
                { key: 'CIG01CZ02-000180', value: 'CIG01CZ02-000180', text: 'เครื่องคอมพิวเตอร์ ( Dell Opti' },
                { key: 'CIG01CZ02-000308', value: 'CIG01CZ02-000308', text: 'Dell DVH' },
                { key: 'dz', value: 'dz', text: 'Algeria' },
                { key: 'as', value: 'as', text: 'American Samoa' },
                { key: 'ad', value: 'ad', text: 'Andorra' },
                { key: 'ao', value: 'ao', text: 'Angola' },
                { key: 'ai', value: 'ai', text: 'Anguilla' },
                { key: 'ag', value: 'ag', text: 'Antigua' },
                { key: 'ar', value: 'ar', text: 'Argentina' },
                { key: 'am', value: 'am', text: 'Armenia' },
                { key: 'aw', value: 'aw', text: 'Aruba' },
                { key: 'au', value: 'au', text: 'Australia' },
                { key: 'at', value: 'at', text: 'Austria' },
                { key: 'az', value: 'az', text: 'Azerbaijan' },
                { key: 'bs', value: 'bs', text: 'Bahamas' },
                { key: 'bh', value: 'bh', text: 'Bahrain' },
                { key: 'bd', value: 'bd', text: 'Bangladesh' },
                { key: 'bb', value: 'bb', text: 'Barbados' },
                { key: 'by', value: 'by', text: 'Belarus' },
                { key: 'be', value: 'be', text: 'Belgium' },
                { key: 'bz', value: 'bz', text: 'Belize' },
                { key: 'bj', value: 'bj', text: 'Benin' }
            ],
            exampleData: [
                {
                    example11: 'example1.1',
                    example12: 'example1.2',
                    example13: 'example1.3',
                    example14: 'example1.4'
                },
                {
                    example11: 'example2.1',
                    example12: 'example2.2',
                    example13: 'example2.3',
                    example14: 'example2.4'
                }
            ],
            arrayInput: [
                {
                    description: '',
                    amount: 0,
                    valuePerUnit: 0,
                    countPrice: 0
                }
            ]
        }
    }

    createData = (data) => {
        console.log('createData', data)
    }
    // onPrint = () => {

    // }

    // BackForm = () => {

    // }

    createData = (data) => {}
    addRow = () => {
        const { arrayInput } = this.state
        let emptyObj = {
            description: '',
            amount: 0,
            valuePerUnit: 0,
            countPrice: 0
        }
        let setArray = arrayInput
        setArray.push(emptyObj)
        this.setState({ arrayInput: setArray })
    }
    deleteRow = (i) => {
        const { arrayInput } = this.state
        let setArray = arrayInput
        setArray.splice(i, 1)
        this.setState({ arrayInput: setArray })
    }
    onChangeTotal = (e, { name, value }) => {
        this.setState({ [name]: value })
    }

    render() {
        const { exampleData } = this.state
        console.log(
            'exampleData',
            exampleData.map((s, i) => s.example11)
        )
        return (
            <React.Fragment>
                <div className="p-10">
                    <div>
                        {/* <div>
                            <button className="bg-blue-400 " onClick={this.addRow}>
                                ++++ Add
                            </button>
                            <Table>
                                <Table.Header>
                                    <Table.Row>
                                        <Table.HeaderCell className="w-[5%]">ลำดับ</Table.HeaderCell>
                                        <Table.HeaderCell className="w-[22.5%]">รายละเอียด</Table.HeaderCell>
                                        <Table.HeaderCell className="w-[22.5%]"> จำนวน</Table.HeaderCell>
                                        <Table.HeaderCell className="w-[22.5%]"> หน่วยละ</Table.HeaderCell>
                                        <Table.HeaderCell className="w-[22.5%]"> จำนวนเงิน</Table.HeaderCell>
                                        <Table.HeaderCell className="w-[10%]"></Table.HeaderCell>
                                    </Table.Row>
                                </Table.Header>

                                <Table.Body>
                                    {arrayInput.length > 0 &&
                                        arrayInput.map((value, i) => {
                                            return (
                                                <Table.Row>
                                                    <Table.Cell className="w-[5%]">{i + 1}</Table.Cell>
                                                    <Table.Cell className="w-[22.5%]">
                                                        <Form.Field
                                                            control={Input}
                                                            name="description"
                                                            placeholder="โปรดใส่รายละเอียด"
                                                            value={description}
                                                            onChange={this.onChangeTotal}
                                                        />
                                                    </Table.Cell>
                                                    <Table.Cell className="w-[22.5%]">
                                                        <Form.Field
                                                            control={Input}
                                                            type="number"
                                                            name="dataQuantity"
                                                            placeholder="โปรดใส่จำนวน"
                                                            value={value.amount}
                                                            onChange={this.onChangeTotal}
                                                        />
                                                    </Table.Cell>
                                                    <Table.Cell className="w-[22.5%]">
                                                        <Form.Field
                                                            control={Input}
                                                            type="number"
                                                            name="dataUnit"
                                                            placeholder="โปรดใส่ราคาต่อ 1 ชิ้น"
                                                            value={value.valuePerUnit}
                                                            onChange={this.onChangeTotal}
                                                        />
                                                    </Table.Cell>
                                                    <Table.Cell className="w-[22.5%]">
                                                        <Form.Field
                                                            disabled
                                                            control={Input}
                                                            name="dataUnit"
                                                            placeholder="ผลรวม"
                                                            value={value.amount * value.valuePerUnit}
                                                            // onChange={this.onChange}
                                                        />
                                                    </Table.Cell>
                                                    <Table.Cell className="w-[10%]">
                                                        <Button onClick={() => this.deleteRow(i)}>Delete</Button>
                                                    </Table.Cell>
                                                </Table.Row>
                                            );
                                        })}
                                </Table.Body>
                            </Table>
                        </div> */}
                        {/* ของฟอร์มห้ามลบ */}
                        {/* <PropertyTransferDocuments countryOptions={countryOptions} /> */}
                        {/* <AdministrativeRequisitionDocument countryOptions={countryOptions} /> */}
                        {/* <PropertyCutDocument countryOptions={countryOptions} exampleData={exampleData} /> */}
                        {/* <Memo countryOptions={countryOptions} exampleData={exampleData} /> */}
                        {/* <OutOfSiteItemRequisitionDocuments countryOptions={countryOptions} exampleData={exampleData} /> */}
                        {/* สิ้นสุดของฟอร์ม */}

                        {/* ของบลิ่งห้ามลบ */}
                        {/* <ProductionInternalMemo countryOptions={countryOptions} /> */}
                        {/* <SellerRegistration /> */}
                        {/* <RegistrationOfProductNumber countryOptions={countryOptions} exampleData={exampleData} /> */}
                        {/* <ApproveToLeaveTheCompany countryOptions={countryOptions} /> */}
                        {/* สิ้นสุดของบอลลิ่ง */}

                        {/* ของออมห้ามลบ */}
                        {/* <RequestUserComputer countryOptions={countryOptions} /> */}
                        {/* <ComputerAndEquipmentRequisition countryOptions={countryOptions} /> */}
                        {/* <RequestSoftwareInstallation countryOptions={countryOptions} /> */}
                        {/* <PickupEquipmen countryOptions={countryOptions} /> */}
                        {/* <InternalRecords countryOptions={countryOptions} exampleData={exampleData} /> */}
                        {/* สิ้นสุดของออม */}

                        {/* ของมาร์คห้ามลบ */}
                        {/* <TransferDocuments/> */}
                        {/* <VehicleReimbursementDocuments /> */}
                        {/* <ApproveParty /> */}
                        {/* <WithdrawMoney /> */}
                        {/* <DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers/> */}
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({})
    ),
    lifecycle({
        componentDidMount() {
            // this.props.AllloadSettings()
        }
    })
)(HomeController)
