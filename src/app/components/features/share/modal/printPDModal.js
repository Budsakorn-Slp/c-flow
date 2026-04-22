import React from 'react';
import { Modal, Button, Grid } from 'semantic-ui-react';
import dayjs from 'dayjs';
import QRCode from 'react-qr-code';
class PrintPDModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            open: false,
        };
    }
    setQrValue = (value) => {
        let qaValue = {
            jobId: value.jobId,
            prodId: value.prodId,
        };
        let qr = JSON.stringify(qaValue);
        return qr;
    };
    printScreen = () => {
        // var printContents = document.getElementById("containerPrintPD").innerHTML;
        // var w = window.innerWidth;
        // var h = window.innerHeight;
        // var myWindow = window.open("", "", `width=${w},height=${h}`,`left=${(w - 570)/2}`);
        // myWindow.document.write(printContents);
        // // document.getElementById('my-node').style.position ='absolute'

        // myWindow.document.close();
        // myWindow.focus();
        // myWindow.print();
        // myWindow.close();
        var printContents = document.getElementById('containerPrintPD').innerHTML;
        var originalContents = document.body.innerHTML;
        document.body.innerHTML = printContents;
        window.focus();
        window.print();
        window.close();
        document.body.innerHTML = originalContents;
        window.location.reload();
    };
    render() {
        const { open, close, pdPrintDetail } = this.props;
        return (
            <React.Fragment>
                <Modal open={open} onClose={close} size="tiny" id="containerPrintPD">
                    <Modal.Content>
                        <div className="modalHeaderText">
                            <p>PD : {pdPrintDetail.prodId}</p>
                            <p>Item Number : {pdPrintDetail.itemName}</p>
                            <p>QTY : {pdPrintDetail.QtySched}</p>
                            <p>Start Date : {dayjs(pdPrintDetail.schedStart).format('DD/MM/YY h:mm A')}</p>
                            <p>End Date : {dayjs(pdPrintDetail.dlvDate).format('DD/MM/YY h:mm A')}</p>
                        </div>
                        <hr style={{ margin: '1rem 0' }}></hr>
                        <div className="wrapperContent">
                            {pdPrintDetail.datas
                                ? pdPrintDetail.datas.map((val) => {
                                      return (
                                          <React.Fragment>
                                              <Grid>
                                                  <Grid.Row className="contentDetail">
                                                      <Grid.Column width={12}>
                                                          <p>{val.jobId}</p>
                                                          <p>{val.text}</p>
                                                      </Grid.Column>
                                                      <Grid.Column width={4}>
                                                          {/* <p>{val.prodId}</p> */}
                                                          <QRCode value={this.setQrValue(val)} size={80} />
                                                      </Grid.Column>
                                                  </Grid.Row>
                                              </Grid>
                                          </React.Fragment>
                                      );
                                  })
                                : null}
                        </div>
                    </Modal.Content>
                    <Modal.Actions>
                        {/* {actions} */}
                        <Button className={'btnAddText buttonPrint'} onClick={this.printScreen} id="buttonPrint">
                            Print
                        </Button>
                    </Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default PrintPDModal;
