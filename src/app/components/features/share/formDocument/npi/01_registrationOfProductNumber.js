import React from 'react';
import { translate, t } from 'react-switch-lang';
import { Input, Form, Table, Button, Icon, Checkbox, Select, Label } from 'semantic-ui-react';
import moment from 'moment';
import UploadFileFormByForm from '../../../share/uploadFileFormByForm';
class RegistrationOfProductNumber extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            section: '',
            agency: '',
            requester: '',
            date: moment().format('YYYY-MM-DD'),
            productType: '',
            productNumber: '',
            productName: '',
            searchName: '',
            itemModelGroup: '',
            itemGroup: '',
            itemSaleStax: '',
            itemSalesPurchase: '',
            storageDimansionGroup: '',
            trackingDimansionGroup: '',
            buyerGroup: '',
            inventoryUnit: '',
            purchaseUnit: '',
            bomUnit: '',
            salesUnit: '',
            vender: '',
            venderItemNumber: '',
            types: [
                { key: 'productNumberNew', value: 'productNumberNew', text: 'Product Number New' },
                { key: 'reviseProductNumber', value: 'reviseProductNumber', text: 'Revise Product Number' },
                { key: 'reviseProductName', value: 'reviseProductName', text: 'Revise Product Name' },
                { key: 'cancelProductNumber', value: 'cancelProductNumber', text: 'Cancel Product Number' },
                { key: 'other', value: 'other', text: 'Other' }
            ],
            type: '',
            datas: [],
            checkDel: {},
            file: [],
            dataFile: [],
            isFile: false
            // exampleData: [
            //     {
            //         productNumbers: '0001',
            //         productName: 'test1',
            //         searchName: 'test1',
            //         itemGroup: 'ASSET',
            //         productType: 'Item'
            //     },
            //     {
            //         productNumbers: '0002',
            //         productName: 'test2',
            //         searchName: 'test2',
            //         itemGroup: 'EXP',
            //         productType: 'Sevice'
            //     }
            // ]
        };
    }
    onChange = (e, { name, value }) => {
        this.setState({ [name]: value });
    };
    onClickSubmit = () => {
        // console.log(body);
        let message =
            this.state.productType +
            '|| ' +
            this.state.productNumber +
            '|| ' +
            this.state.productName +
            '|| ' +
            this.state.searchName +
            '|| ' +
            this.state.itemGroup +
            '|| ' +
            this.state.type +
            '||' +
            this.state.date;
        console.log(message);
        // window.alert(message);
        this.setState({
            productType: '',
            productNumber: '',
            productName: '',
            searchName: '',
            itemGroup: '',
            type: '',
            date: moment().format('YYYY-MM-DD'),
            itemModelGroup: '',
            itemSaleStax: '',
            itemSalesPurchase: '',
            storageDimansionGroup: '',
            trackingDimansionGroup: '',
            buyerGroup: '',
            inventoryUnit: '',
            purchaseUnit: '',
            bomUnit: '',
            vender: '',
            venderItemNumber: '',
            datas: []
        });
    };
    onClickAdd = (body) => {
        const { datas } = this.state;
        let bodydel = {
            productNumbers: body.productNumber,
            productName: body.productName,
            searchName: body.searchName,
            itemGroup: body.itemGroup,
            productType: body.productType,
            isSelect: false
        };
        let bodydel2 = datas;
        bodydel2.push(bodydel);

        this.setState({
            datas: bodydel2
        });
    };
    onCheck = (e, { name, checked }) => {
        const { datas } = this.state;
        let findIndex = datas.findIndex((s) => s.productNumbers === name);
        let newdatas = datas;
        newdatas[findIndex]['isSelect'] = checked;

        this.setState({ datas: newdatas });
    };
    onDel = () => {
        const { datas } = this.state;
        this.setState({ datas: datas.filter((s) => !s.isSelect) });
    };
    onClickAddFile = () => {
        const { file } = this.state;
        let data23 = this.state.dataFile;
        data23.push(file);

        this.setState({ dataFile: data23 });
    };
    delFile = (indexx) => {
        const { dataFile } = this.state;
        let datas2 = dataFile.filter((s, i) => i !== indexx);
        this.setState({ dataFile: datas2 });
    };
    onSetFile = (datas) => {
        this.setState({ file: datas[datas.length - 1] });
    };

    render() {
        const { countryOptions } = this.props;
        const {
            types,
            agency,
            type,
            date,
            requester,
            productType,
            productNumber,
            productName,
            searchName,
            itemModelGroup,
            itemGroup,
            itemSaleStax,
            itemSalesPurchase,
            storageDimansionGroup,
            trackingDimansionGroup,
            buyerGroup,
            inventoryUnit,
            purchaseUnit,
            bomUnit,
            vender,
            venderItemNumber,
            datas,
            salesUnit,
            dataFile
        } = this.state;
        const Typeproduct = [
            { key: 'item', value: 'item', text: 'Item' },
            { key: 'service', value: 'service', text: 'Sevice' }
        ];

        return (
            <React.Fragment>
                <div className=" mainForm">
                    <div className="secondForm">
                        <Form>
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('npi.date')}
                                    width={6}
                                    name="date"
                                    value={date}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                    type="date"
                                />

                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('purchase.request')}
                                    width={6}
                                    placeholder={t('purchase.request')}
                                    disabled={true}
                                    name="requester"
                                    value={requester}
                                    onChange={this.onChange}
                                />
                                <Form.Field
                                    control={Input}
                                    label={t('purchase.agency')}
                                    width={6}
                                    placeholder={t('purchase.agency')}
                                    disabled={true}
                                    name="agency"
                                    value={agency}
                                    onChange={this.onChange}
                                />
                            </Form.Group>
                            {/* <Form.Field control={Input} name="section" value={section} label="หัวข้อ" placeholder="หัวข้อ" onChange={this.onChange} /> */}
                            <h2>Type</h2>
                            <Form.Group inline required className="!mt-6 !ml-4 !text-black">
                                {types.map((m, i) => {
                                    return (
                                        <Form.Radio
                                            radio
                                            label={m.text}
                                            name="type"
                                            onChange={this.onChange}
                                            value={m.value}
                                            checked={m.value === type}
                                        />
                                    );
                                })}
                            </Form.Group>
                            <hr className="mb-8 mt-10" />
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.productType')}
                                    placeholder={t('npi.productType')}
                                    width={4}
                                    name="productType"
                                    value={productType}
                                    onChange={this.onChange}
                                    options={Typeproduct}
                                />
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('npi.productNumber')}
                                    width={4}
                                    placeholder={t('npi.productNumber')}
                                    name="productNumber"
                                    value={productNumber}
                                    onChange={this.onChange}
                                />
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('npi.productName')}
                                    width={4}
                                    placeholder={t('npi.productName')}
                                    name="productName"
                                    value={productName}
                                    onChange={this.onChange}
                                />
                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('npi.searchName')}
                                    width={4}
                                    placeholder={t('npi.searchName')}
                                    name="searchName"
                                    value={searchName}
                                    onChange={this.onChange}
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.itemModelGroup')}
                                    placeholder={t('npi.itemModelGroup')}
                                    width={4}
                                    name="itemModelGroup"
                                    value={itemModelGroup}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />

                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.itemGroup')}
                                    width={4}
                                    placeholder={t('npi.itemGroup')}
                                    name="itemGroup"
                                    value={itemGroup}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.itemSaleStax')}
                                    width={4}
                                    placeholder={t('npi.itemSaleStax')}
                                    name="itemSaleStax"
                                    value={itemSaleStax}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.itemSalesPurchase')}
                                    width={4}
                                    placeholder={t('npi.itemSalesPurchase')}
                                    name="itemSalesPurchase"
                                    value={itemSalesPurchase}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.storageDimansionGroup')}
                                    placeholder={t('npi.storageDimansionGroup')}
                                    width={6}
                                    name="storageDimansionGroup"
                                    value={storageDimansionGroup}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />

                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.trackingDimansionGroup')}
                                    width={6}
                                    placeholder={t('npi.trackingDimansionGroup')}
                                    name="trackingDimansionGroup"
                                    value={trackingDimansionGroup}
                                    options={countryOptions}
                                    onChange={this.onChange}
                                />
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.buyerGroup')}
                                    width={6}
                                    placeholder={t('npi.buyerGroup')}
                                    options={countryOptions}
                                    name="buyerGroup"
                                    value={buyerGroup}
                                    onChange={this.onChange}
                                />
                            </Form.Group>
                            <hr className="mb-8 mt-10" />
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.inventoryUnit')}
                                    placeholder={t('npi.inventoryUnit')}
                                    width={4}
                                    name="inventoryUnit"
                                    value={inventoryUnit}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />

                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.purchaseUnit')}
                                    width={4}
                                    placeholder={t('npi.purchaseUnit')}
                                    name="purchaseUnit"
                                    value={purchaseUnit}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.salesUnit')}
                                    width={4}
                                    options={countryOptions}
                                    placeholder={t('npi.salesUnit')}
                                    name="salesUnit"
                                    value={salesUnit}
                                    onChange={this.onChange}
                                />
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.bomUnit')}
                                    width={4}
                                    placeholder={t('npi.bomUnit')}
                                    name="bomUnit"
                                    options={countryOptions}
                                    value={bomUnit}
                                    onChange={this.onChange}
                                />
                            </Form.Group>
                            <hr className="mb-8 mt-10" />
                            <Form.Group>
                                <Form.Field
                                    required
                                    control={Select}
                                    label={t('npi.vender')}
                                    placeholder={t('npi.vender')}
                                    width={8}
                                    name="vender"
                                    value={vender}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />

                                <Form.Field
                                    required
                                    control={Input}
                                    label={t('npi.venderItemNumber')}
                                    width={8}
                                    placeholder={t('npi.venderItemNumber')}
                                    name="venderItemNumber"
                                    value={venderItemNumber}
                                    onChange={this.onChange}
                                    options={countryOptions}
                                />
                            </Form.Group>
                            <div className="flex justify-end items-end">
                                <Form.Group>
                                    <Label className="iconAdd " onClick={() => this.onClickAdd(this.state)}>
                                        <Icon name="plus circle" size="big" className="!m-0" color="black" />
                                    </Label>

                                    <Label className=" iconDelete " onClick={this.onDel}>
                                        <Icon name="trash alternate" size="big" className="!m-0" color="black" />
                                    </Label>
                                </Form.Group>
                            </div>
                            <div className=" !m-0">
                                <Table celled compact definition>
                                    <Table.Header>
                                        <Table.Row>
                                            <Table.HeaderCell width={1} />
                                            <Table.HeaderCell>{t('npi.productNumber')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('npi.productName')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('npi.searchName')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('npi.productType')}</Table.HeaderCell>
                                            <Table.HeaderCell>{t('npi.itemGroup')}</Table.HeaderCell>
                                        </Table.Row>
                                    </Table.Header>

                                    {Array.isArray(datas) && datas.length > 0
                                        ? datas.map((s, i) => {
                                              console.log(s);
                                              return (
                                                  <Table.Body>
                                                      <Table.Row>
                                                          <Table.Cell width={1}>
                                                              <Checkbox onChange={this.onCheck} checked={s.isSelect} name={s.productNumbers} />
                                                          </Table.Cell>
                                                          <Table.Cell>{s.productNumbers}</Table.Cell>
                                                          <Table.Cell>{s.productName}</Table.Cell>
                                                          <Table.Cell>{s.searchName}</Table.Cell>
                                                          <Table.Cell>{s.productType}</Table.Cell>
                                                          <Table.Cell>{s.itemGroup}</Table.Cell>
                                                      </Table.Row>
                                                  </Table.Body>
                                              );
                                          })
                                        : ''}
                                </Table>
                            </div>

                            <UploadFileFormByForm
                                setData={this.onSetFile}
                                onClickAddFile={this.onClickAddFile}
                                dataTable={dataFile}
                                delFile={this.delFile}
                            />

                            <h2>Work flow status</h2>
                        </Form>
                        <div className="mainForm ">
                            <Button className="saveButton" onClick={this.onClickSubmit}>
                                Save
                            </Button>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
RegistrationOfProductNumber.defaultProps = {};
export default translate(RegistrationOfProductNumber);
