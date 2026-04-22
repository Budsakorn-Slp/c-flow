import React, { createRef } from 'react';
import { translate } from 'react-switch-lang';
import { Modal, Button, Grid, Container } from 'semantic-ui-react';
import { eventKeyHandle } from '../../../../share/constant';

class ModalActions extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            clickAddScrap: createRef(),
            clickFinish: createRef(),
        };
        this.keyDownEvent = this.keyDownEvent.bind(this);
    }

    componentDidMount() {
        document.addEventListener('keydown', this.keyDownEvent);
    }
    componentWillUnmount() {
        document.removeEventListener('keydown', this.keyDownEvent);
    }

    keyDownEvent(event) {
        const { onEnableKey } = this.props;
        //code: "NumpadEnter", key: "Enter", keyCode: 13
        //code: "Delete", key: "Delete", keyCode: 46
        //code: "NumpadMultiply", key: "*",keyCode: 106
        if (onEnableKey) {
            try {
                switch (event.keyCode) {
                    case eventKeyHandle.enter: //13//enter
                        // this.enterAction()
                        break;
                    case eventKeyHandle.del: // 110: //del .
                        break;
                    case eventKeyHandle.back: // 111: // /
                        this.onClickBack();
                        break;
                    case eventKeyHandle.help: // 106: //*
                        // this.onClickHelp()
                        break;
                    case eventKeyHandle.up: // 109: // - Up
                        this.state.clickAddScrap.current.focus();
                        // this.onItemRowSelect("up")
                        break;
                    case eventKeyHandle.down: // 107: // + Down
                        this.state.clickFinish.current.focus();
                        // this.onItemRowSelect("down")
                        // this.inputRef.current.focus();
                        break;
                    default:
                        break;
                }
            } catch (error) {
                // console.log(error)
            }
        }
    }

    onChange = (e, { name, value }) => {
        // console.log(name)
        // console.log(value)
        this.setState({ name: value });
    };

    onClickView = () => {
        const { confirm } = this.props;
        confirm('openAddScrap');
    };

    onClickEdit = () => {
        const { confirm } = this.props;
        confirm('finishWithoutScrap');
    };

    onClickBack = () => {
        const { discard } = this.props;
        discard('finishWithAddScrap');
    };

    render() {
        const { t } = this.props;
        // const { dateTime } = this.state
        // const columnMenu = [t('display.line'), t('display.itemNo'), t('display.itemName'), t('display.remainder'), t('display.goodQuantity')]
        // // const columnMenu = [t('display.cigInternalRef'), t('display.detail'), t('display.itemNo'), t('display.quantity')]
        // const rowData = ["00000000000000000000000000",
        //     "00000000000000000000000000", "00000000000000000000000000",
        //     "00000000000000000000000000"]
        return (
            <React.Fragment>
                <Modal
                    open={true}
                    // onClose={close}
                >
                    <Modal.Header>
                        <Grid>
                            <Grid.Row columns={2}>
                                <Grid.Column>
                                    <p></p>
                                </Grid.Column>
                                <Grid.Column textAlign={'right'} verticalAlign={'middle'}>
                                    <Button icon={'close'} />
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                    </Modal.Header>
                    <Modal.Content scrolling>
                        <Modal.Description>
                            {/* {content} */}
                            <Container>
                                <Grid>
                                    <Grid.Row columns={1} textAlign={'center'}>
                                        <Grid.Column>
                                            <Button ref={this.state.clickAddScrap} className={'btnEditText reportSize'} onClick={this.onClickView}>
                                                {t('common.view')}
                                            </Button>
                                            {/* <Button ref={this.state.clickAddScrap} className={"btnEditText reportSize"} onClick={this.onClickAddScrap}>{t('display.addScrap')}</Button> */}
                                            {/* <Button ref={this.state.clickAddScrap} className={"btnDisplay btnMenuSelect"} onClick={this.onClickAddScrap}>{t('display.addScrap')}</Button> */}
                                        </Grid.Column>
                                    </Grid.Row>
                                    <Grid.Row columns={1} textAlign={'center'}>
                                        <Grid.Column>
                                            <Button ref={this.state.clickFinish} className={'btnEditText reportSize'} onClick={this.onClickEdit}>
                                                {t('common.edit')}
                                            </Button>
                                            {/* <Button ref={this.state.clickFinish} className={"btnEditText reportSize"} onClick={this.onClickFinish}>{t('display.finish')}</Button> */}
                                            {/* <Button ref={this.state.clickFinish} className={"btnDisplay btnMenuSelect"} onClick={this.onClickFinish}>{t('display.finish')}</Button> */}
                                        </Grid.Column>
                                    </Grid.Row>

                                    <Grid.Row columns={1}>
                                        <Grid.Column textAlign={'center'}>
                                            <Button className={'btnAddTextInvert reportSize'} onClick={this.onClickBack}>
                                                {t('common.back')}
                                            </Button>

                                            {/* <Button className={"btnAddText"} onClick={this.enterAction}>{t('common.enter')}</Button> */}

                                            {/* <Button className={"btnDisplay btnEnter small"} /> */}
                                            {/* <Button className={"btnDisplay btnBackDisplay small"} onClick={this.onClickBack} /> */}
                                            {/* <Button className={"btnDisplay btnArrowUp small"} />
                                        <Button className={"btnDisplay btnArrowDown small"} /> */}
                                        </Grid.Column>
                                    </Grid.Row>
                                </Grid>
                            </Container>
                        </Modal.Description>
                    </Modal.Content>
                </Modal>

                {/* < Container >
               

            </Container> */}
            </React.Fragment>
        );
    }
}
export default translate(ModalActions);
