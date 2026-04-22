import React from 'react';
import { Modal, Grid, Label, Icon, Button, Input, Form, Select } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';
import TableDataWithRowClicked from '../../transfer/views/tableDataWithRowClicked';

class SelectItemsFromWarehouseModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            setData: false,
        };
    }

    render() {
        const {
            open,
            datas,
            headerText,
            actions,
            close,
            t,
            warehouseOptions,
            onChange,
            warehouseShowModal,
            onRowClicked,
            onChangeCheckBox,
            onSubmitData,
            isEditMode,
        } = this.props;
        const { setData } = this.state;

        return (
            <React.Fragment>
                <Modal open={open} onClose={close} closeIcon={true}>
                    {/* <Modal.Header>{headerText}</Modal.Header> */}
                    <Modal.Content scrolling style={{ height: '60vh' }}>
                        <Modal.Description>
                            {/* {content} */}
                            <React.Fragment>
                                <Grid>
                                    <Grid.Row>
                                        <Grid.Column width={12}>
                                            <Grid>
                                                <Grid.Row>
                                                    <Grid.Column width={2} verticalAlign={'middle'}>
                                                        <Icon style={{ fontSize: '3.5vh' }} name="point" />
                                                    </Grid.Column>
                                                    <Grid.Column width={14} verticalAlign={'middle'}>
                                                        <span>
                                                            <p> {t('transfer.fromWarehouse')}</p>
                                                            <p>{warehouseShowModal ? warehouseShowModal.fromWarehouse : '-'}</p>
                                                        </span>
                                                    </Grid.Column>
                                                </Grid.Row>
                                                <Grid.Row>
                                                    <Grid.Column width={2} verticalAlign={'middle'}>
                                                        <Icon style={{ fontSize: '3.5vh' }} name="point" />
                                                    </Grid.Column>
                                                    <Grid.Column width={14} verticalAlign={'middle'}>
                                                        <span>
                                                            <p>{t('transfer.toWarehouse')}</p>
                                                            <p>{warehouseShowModal ? warehouseShowModal.toWarehouse : '-'}</p>
                                                            {/* <Form.Field
                                                                disabled
                                                                control={Select}
                                                                options={warehouseOptions}
                                                                onChange={this.props.onChange}
                                                                name="toWarehouse"
                                                                value={warehouseShowModal.toWarehouse}
                                                                search
                                                                placeholder={t('common.chooseOptions')}
                                                            // icon={'search'}
                                                            /> */}
                                                        </span>
                                                    </Grid.Column>
                                                </Grid.Row>
                                            </Grid>
                                        </Grid.Column>
                                        <Grid.Column width={4} textAlign={'center'} verticalAlign={'middle'}>
                                            <Button className={'btnScan'}></Button>
                                        </Grid.Column>
                                    </Grid.Row>
                                    <Grid.Row columns={1}>
                                        <Grid.Column>
                                            <TableDataWithRowClicked
                                                onRowClicked={onSubmitData}
                                                datas={datas}
                                                modalSelectItems={true}
                                                onChangeCheckBox={onChangeCheckBox}
                                                isEditMode={isEditMode}
                                            />
                                        </Grid.Column>
                                    </Grid.Row>
                                </Grid>
                            </React.Fragment>
                        </Modal.Description>
                    </Modal.Content>
                    <Modal.Actions>
                        {/* {actions} */}
                        {/* <React.Fragment>
                            <Grid>
                                <Grid.Row columns={1}>
                                    <Grid.Column>
                                        <Button className={"btnAddText transfer"} onClick={onSubmitData}>Add</Button>
                                    </Grid.Column>
                                </Grid.Row>
                            </Grid>
                        </React.Fragment> */}
                    </Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

export default translate(SelectItemsFromWarehouseModal);
