import React from 'react';
import { Grid, Button, Form, Input, Modal } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class SellOrderListModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            dataCus: [],
            isDefault: true,
        };
    }
    setDefaultData = (dataDD) => {
        let { dataCus } = this.state;
        dataDD = dataDD.filter((d) => d.drawingNo !== null);
        dataCus.push(...dataDD);
        this.setState({ isDefault: false });
        return dataCus;
    };
    onChange = (e, { name, value }) => {
        // let { dataCus } = this.state

        if (name === 'search') {
            let test = this.props.sellOrdersData.filter(
                (d) =>
                    d.customer.accountNum.toLowerCase().search(value.toLowerCase()) >= 0 ||
                    d.customer.custName.toLowerCase().search(value.toLowerCase()) >= 0 ||
                    d.drawingNo.toLowerCase().search(value.toLowerCase()) >= 0,
            );

            this.setState({ dataCus: test });
        } else if (value === '') {
            let { dataCus } = this.state;
            dataCus.push(...this.props.sellOrdersData);
        }
    };

    onClickSelect(data) {
        this.props.onCustomerSearchSuccess(data);
    }

    render() {
        const { open, headerText, actions, close, t, sellOrdersData } = this.props;
        let { dataCus, isDefault } = this.state;
        if (isDefault && sellOrdersData !== 'REQUEST_STATE') {
            this.setDefaultData(sellOrdersData);
        }

        // const columns = [
        //     {
        //         name: t("drawing.accountNum"),
        //         selector: 'customer.accountNum',
        //         sortable: true,
        //         width: '130px',
        //         center: true
        //     },
        //     {
        //         name: t("drawing.custName"),
        //         selector: 'customer.custName',
        //         sortable: true,
        //         width: '430px',
        //         center: true
        //     },
        //     {
        //         name: t("drawing.drawingNo"),
        //         selector: 'drawingNo',
        //         sortable: true,
        //         width: '130px',
        //         center: true
        //     },
        //     {
        //         name: t("drawing.drawingRev"),
        //         selector: 'drawingRev',
        //         sortable: true,
        //         width: '130px',
        //         center: true
        //     }, {

        //         width: '100px',
        //         cell: row => <React.Fragment>
        //             <div className="tableItem action">
        //                 <Button icon="check" className="btnView" onClick={() => this.onClickSelect(row)} />

        //             </div>
        //         </React.Fragment>

        //     }

        // ]
        return (
            <React.Fragment>
                <Modal open={open} onClose={close}>
                    <Modal.Header>{headerText}</Modal.Header>
                    <Modal.Content>
                        <React.Fragment>
                            <Grid>
                                <Grid.Row>
                                    <Grid.Column width={5}>
                                        <p>{t('common.search')} </p>
                                        <Form.Field control={Input} onChange={this.onChange} name="search" />
                                    </Grid.Column>
                                </Grid.Row>
                            </Grid>
                        </React.Fragment>
                    </Modal.Content>
                    <Modal.Content>
                        <Modal.Description>
                            {/* <CustomTable
                                columns={columns}
                                datas={Array.isArray(dataCus) ? dataCus : null}
                                canFilter={true}
                                filterKey={"drawingNo"} /> */}

                            <React.Fragment>
                                <div className={''} style={{ maxHeight: '300px', overflowX: 'hidden', overflowY: 'auto' }}>
                                    <Grid>
                                        <Grid.Row>
                                            <Grid.Column width={2}>
                                                <h3 style={{ textAlign: 'center' }}>{t('drawing.accountNum')}</h3>
                                            </Grid.Column>
                                            <Grid.Column width={7}>
                                                <h3 style={{ textAlign: 'center' }}>{t('drawing.custName')}</h3>
                                            </Grid.Column>
                                            <Grid.Column width={3}>
                                                <h3 style={{ textAlign: 'center' }}>{t('drawing.drawingNo')}</h3>
                                            </Grid.Column>
                                            <Grid.Column width={3}>
                                                <h3 style={{ textAlign: 'center' }}>{t('drawing.drawingRev')}</h3>
                                            </Grid.Column>
                                            <Grid.Column width={1}></Grid.Column>
                                        </Grid.Row>
                                        {dataCus
                                            ? dataCus.map((d, i) => {
                                                  return (
                                                      <Grid.Row key={i}>
                                                          <Grid.Column width={2}>
                                                              <p className="viewSummaryHeader" style={{ textAlign: 'center' }}>
                                                                  {d.customer ? d.customer.accountNum : ''}
                                                              </p>
                                                          </Grid.Column>
                                                          <Grid.Column width={7}>
                                                              <p className="viewSummaryHeader">{d.customer ? d.customer.custName : ''}</p>
                                                          </Grid.Column>
                                                          <Grid.Column width={3}>
                                                              <p className="viewSummaryHeader" style={{ textAlign: 'center' }}>
                                                                  {d.drawingNo}
                                                              </p>
                                                          </Grid.Column>
                                                          <Grid.Column width={3}>
                                                              <p className="viewSummaryHeader" style={{ textAlign: 'center' }}>
                                                                  {d.drawingRev}
                                                              </p>
                                                          </Grid.Column>
                                                          <Grid.Column width={1}>
                                                              <Button icon="check" className="btnView" onClick={() => this.onClickSelect(d)} />
                                                          </Grid.Column>
                                                      </Grid.Row>
                                                  );
                                              })
                                            : 'No Data'}
                                    </Grid>
                                </div>
                            </React.Fragment>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>{actions}</Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default translate(SellOrderListModal);
