import React from 'react';
import { Grid, Button, Form, Input, Modal, Divider } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class PrintModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            // dataCus: [],
            isDefault: true,
            productReceiptTransInfo: [],
            //  props.tagDataSelect.productReceiptTransInfo,
        };
    }

    setDefaultData = (dataDD) => {
        console.log('dataDD', dataDD);
        let { productReceiptTransInfo } = this.state;
        dataDD.map((b) => {
            b.printQty = 1;
            b.qty = b.qtyReceived ? b.qtyReceived : b.qty ? b.qty : 0;
        });
        productReceiptTransInfo.push(...dataDD);
        this.setState({ isDefault: false });
        return productReceiptTransInfo;
    };

    onChange = (e, { name, value, id }) => {
        let { productReceiptTransInfo } = this.state;
        let dataIndex = productReceiptTransInfo.findIndex((b) => b.$id === id);
        if (name === 'qty') {
            productReceiptTransInfo[dataIndex]['qty'] = value;
        } else if (name === 'printQty') {
            productReceiptTransInfo[dataIndex]['printQty'] = value;
        }
        this.setState({ productReceiptTransInfo: productReceiptTransInfo });
    };

    onChangeQty = (mode, row) => {
        let { productReceiptTransInfo } = this.state;
        let datasIndex = productReceiptTransInfo.findIndex((b) => b.$id === row.$id);
        // console.log(mode)
        switch (mode) {
            case 'add':
                productReceiptTransInfo[datasIndex]['printQty'] = parseFloat(productReceiptTransInfo[datasIndex]['printQty']) + 1;
                break;
            case 'minus':
                productReceiptTransInfo[datasIndex]['printQty'] = parseFloat(productReceiptTransInfo[datasIndex]['printQty']) - 1;
                break;
            default:
                break;
        }
        this.setState({ productReceiptTransInfo: productReceiptTransInfo });
    };

    onClickSelect(data) {
        this.props.onCustomerSearchSuccess(data);
    }

    submitData = () => {
        const { productReceiptTransInfo } = this.state;
        const { tagDataSelect } = this.props;
        console.log(this.state);
        console.log(tagDataSelect);

        let body = {
            // "invoiceAccount": tagDataSelect.invoiceAccount,
            // "purchNum": tagDataSelect.purchNum,
            // "packingSlipId": tagDataSelect.packingSlipId,
            // "dlvDate": tagDataSelect.dlvDate,
            // ...tagDataSelect,
            purchId: tagDataSelect.purchId ? tagDataSelect.purchId : '',
            vendorAccount: tagDataSelect.vendorAccount ? tagDataSelect.vendorAccount : '',
            vendorName: tagDataSelect.vendorName ? tagDataSelect.vendorName : '',
            purchaseOrderStatus: tagDataSelect.purchaseOrderStatus ? tagDataSelect.purchaseOrderStatus : '',
            documentStatus: tagDataSelect.documentStatus ? tagDataSelect.documentStatus : '',
            approvalStatus: tagDataSelect.approvalStatus ? tagDataSelect.approvalStatus : '',
            inventSiteId: tagDataSelect.inventSiteId ? tagDataSelect.inventSiteId : '',
            inventLocationId: tagDataSelect.inventLocationId ? tagDataSelect.inventLocationId : '',
            orderer: tagDataSelect.orderer ? tagDataSelect.orderer : '',
            requester: tagDataSelect.requester ? tagDataSelect.requester : '',
            packingSlipId: tagDataSelect.packingSlipId ? tagDataSelect.packingSlipId : '',
            createdDateTime: tagDataSelect.createdDateTime ? tagDataSelect.createdDateTime : '',
            dlvDate: tagDataSelect.dlvDate ? tagDataSelect.dlvDate : '',
            productReceiptTransInfo: productReceiptTransInfo,
        };
        this.props.createRmTag(body);
    };

    render() {
        const { open, headerText, actions, close, t, tagDataSelect, mode } = this.props;
        const { dataCus, isDefault, productReceiptTransInfo } = this.state;
        switch (mode) {
            case 'pdTag':
                if (isDefault && Array.isArray(tagDataSelect) && tagDataSelect.length > 0) {
                    this.setDefaultData(tagDataSelect);
                }
                break;
            case 'rmTag':
                if (isDefault && Array.isArray(tagDataSelect.productReceiptTransInfo) && tagDataSelect.productReceiptTransInfo.length > 0) {
                    this.setDefaultData(tagDataSelect.productReceiptTransInfo);
                }
                break;
            default:
                if (isDefault && Array.isArray(tagDataSelect.purchaseOrderLineInfo) && tagDataSelect.purchaseOrderLineInfo.length > 0) {
                    // purchaseOrderLineInfo
                    // productReceiptTransInfo
                    this.setDefaultData(tagDataSelect.purchaseOrderLineInfo);
                }
                break;
        }

        let tagDataLength = Array.isArray(productReceiptTransInfo) && productReceiptTransInfo.length > 0 ? productReceiptTransInfo.length : 0;
        console.log('printModal', this.props);
        console.log('printModal', this.state);
        return (
            <React.Fragment>
                <Modal open={open} onClose={close} closeIcon={true}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content>
                        <div className={'itemRow'}>
                            <Grid>
                                {Array.isArray(productReceiptTransInfo) &&
                                    productReceiptTransInfo.length > 0 &&
                                    productReceiptTransInfo.map((b, i) => {
                                        return (
                                            <React.Fragment>
                                                <Grid.Row columns={1}>
                                                    <Grid.Column>
                                                        <Grid>
                                                            <Grid.Row columns={1}>
                                                                <Grid.Column>
                                                                    <p className={'titleName'}>{t('warehouse.itemNo')}</p>
                                                                    <p className={'subTitleName'}>{b.itemId}</p>
                                                                </Grid.Column>
                                                            </Grid.Row>
                                                            <Grid.Row columns={1}>
                                                                <Grid.Column>
                                                                    <p className={'titleName'}>{t('warehouse.itemName')}</p>
                                                                    <p className={'subTitleName'}>{b.itemName}</p>
                                                                </Grid.Column>
                                                            </Grid.Row>
                                                            <Grid.Row>
                                                                <Grid.Column width={4}>
                                                                    <p className={'titleName'}>{t('warehouse.receiveQty')}</p>
                                                                    <Input
                                                                        name={'qty'}
                                                                        id={b.$id}
                                                                        value={b.qty}
                                                                        onChange={this.onChange}
                                                                        className={'modalQtyValue'}
                                                                    />
                                                                </Grid.Column>
                                                                <Grid.Column width={4}>
                                                                    <p className={'titleName'}>{t('warehouse.unit')}</p>
                                                                    <p className={'subTitleName'} style={{ paddingTop: '0.7em' }}>
                                                                        Sheet
                                                                    </p>
                                                                </Grid.Column>
                                                                <Grid.Column width={8}>
                                                                    <p className={'titleName'}>{t('warehouse.tagUnit')}</p>
                                                                    <Button
                                                                        className={'btnAddMinus'}
                                                                        onClick={() => this.onChangeQty('minus', b)}
                                                                        icon={'minus circle'}
                                                                    />
                                                                    <Input
                                                                        name={'printQty'}
                                                                        value={b.printQty}
                                                                        id={b.$id}
                                                                        onChange={this.onChange}
                                                                        className={'modalQtyValue'}
                                                                    />
                                                                    <Button
                                                                        className={'btnAddMinus'}
                                                                        onClick={() => this.onChangeQty('add', b)}
                                                                        icon={'add circle'}
                                                                    />
                                                                </Grid.Column>
                                                            </Grid.Row>
                                                        </Grid>
                                                    </Grid.Column>
                                                </Grid.Row>
                                                {tagDataLength - 1 !== i && <Divider />}
                                            </React.Fragment>
                                        );
                                    })}
                            </Grid>
                        </div>
                    </Modal.Content>
                    <Modal.Actions>
                        {/* {actions} */}
                        <Button className={'btnAddText'} onClick={this.submitData}>
                            {t('common.print')}
                        </Button>
                    </Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

PrintModal.defaultProps = {
    mode: '',
};
export default translate(PrintModal);
