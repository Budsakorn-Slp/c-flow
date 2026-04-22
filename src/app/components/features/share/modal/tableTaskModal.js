import React from 'react';
import { translate } from 'react-switch-lang';
import { eventKeyHandle } from '../../../../share/constant';
import { Grid, Modal, Divider, Button } from 'semantic-ui-react';
import HelperKeypad from '../../displayTableTask/views/HelperKeypad';

class TableTaskModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
        this.keyDownEvent = this.keyDownEvent.bind(this);
    }

    componentDidMount() {
        // const input = document.createElement("input");
        document.addEventListener('keydown', this.keyDownEvent);
    }
    componentWillUnmount() {
        document.removeEventListener('keydown', this.keyDownEvent);
    }

    keyDownEvent(event) {
        // console.log(event)
        const { onEnableKey } = this.props;
        // console.log(onEnableKey)

        // const { onDuring } = this.state
        //code: "NumpadEnter", key: "Enter", keyCode: 13
        //code: "Delete", key: "Delete", keyCode: 46
        //code: "NumpadMultiply", key: "*",keyCode: 106
        if (onEnableKey) {
            try {
                switch (event.keyCode) {
                    case eventKeyHandle.enter: //13//enter
                        this.enterAction();
                        break;
                    case eventKeyHandle.del: // 110: //del .
                        break;
                    case eventKeyHandle.back: // 111: // /
                        this.backAction();
                        break;
                    case eventKeyHandle.help: // 106: //*
                        this.onClickHelp();
                        break;
                    case eventKeyHandle.up: // 109: // - Up
                        break;
                    case eventKeyHandle.down: // 107: // + Down
                        break;
                    default:
                        break;
                }
            } catch (error) {
                // console.log(error)
            }
        }
    }
    enterAction = () => {
        const { confirm, module, t } = this.props;
        confirm(module);
    };

    backAction = () => {
        const { discard, module } = this.props;
        discard(module);
    };

    render() {
        const { t, open, close, isClose, headerTitle, errorLists, clickClearFn, btnClearText } = this.props;
        return (
            <React.Fragment>
                <Modal
                    // basic
                    open={open}
                    onClose={close}
                    closeIcon={isClose}
                    // size='small'
                >
                    {/* <Header icon>
                        <Icon name='archive' />
                        Archive Old Messages
                    </Header> */}
                    <Modal.Content>
                        <Grid>
                            <Grid.Row width={1}>
                                <Grid.Column>
                                    {/* {content} */}

                                    <React.Fragment>
                                        <Grid>
                                            <Grid.Row columns={2}>
                                                <Grid.Column verticalAlign={'middle'}> {headerTitle}</Grid.Column>
                                                <Grid.Column textAlign={'right'} verticalAlign={'middle'}>
                                                    <Button className={'btnActionModal'} icon={'close'} onClick={close} />
                                                </Grid.Column>
                                            </Grid.Row>
                                            <Grid.Row>
                                                <Grid.Column>
                                                    <div className={''} style={{ height: '40vh', overflowX: 'hidden', overflowY: 'auto' }}>
                                                        <Grid>
                                                            {Array.isArray(errorLists) && errorLists.length > 0 ? (
                                                                errorLists.map((b) => {
                                                                    return (
                                                                        <React.Fragment>
                                                                            <Grid.Row>
                                                                                <Grid.Column width={6}>
                                                                                    <p>{b.code ? b.code : '-'}</p>
                                                                                </Grid.Column>
                                                                                <Grid.Column width={10}>
                                                                                    <p>{b.error ? b.error : '-'}</p>
                                                                                </Grid.Column>
                                                                            </Grid.Row>
                                                                            <Divider />
                                                                        </React.Fragment>
                                                                    );
                                                                })
                                                            ) : (
                                                                <p>{t('share.noData')}</p>
                                                            )}
                                                        </Grid>
                                                    </div>
                                                </Grid.Column>
                                            </Grid.Row>
                                            <Grid.Row>
                                                <Grid.Column textAlign={'right'}>
                                                    <Button className={'btnAddText'} onClick={clickClearFn}>
                                                        {btnClearText}
                                                    </Button>
                                                    <Button className={'btnAddTextInvert'} onClick={close}>
                                                        {t('common.cancel')}
                                                    </Button>

                                                    {/* <Button className={"btnAddText"}>Cana</Button> */}
                                                </Grid.Column>
                                            </Grid.Row>
                                        </Grid>
                                    </React.Fragment>
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                    </Modal.Content>
                    <Modal.Actions className="actionsLeftHelperKey">
                        <HelperKeypad
                            modal={true}
                            buttons={{
                                enter: true,
                                back: true,
                            }}
                        />
                    </Modal.Actions>
                    {/* <Modal.Actions>
                        <Button basic color='red' inverted onClick={close}>
                            <Icon name='remove' /> No
                        </Button>
                        <Button color='green' inverted onClick={submitData}>
                            <Icon name='checkmark' /> Yes
                        </Button>
                    </Modal.Actions> */}
                </Modal>
            </React.Fragment>
        );
    }
}

TableTaskModal.defaultProps = {
    isClose: true,
};
export default translate(TableTaskModal);

// function ConfirmModal() {
//   const [open, setOpen] = React.useState(false)

//   return (
//     <Modal
//       basic
//       onClose={() => setOpen(false)}
//       onOpen={() => setOpen(true)}
//       open={open}
//       size='small'
//       trigger={<Button>Basic Modal</Button>}
//     >
//       <Header icon>
//         <Icon name='archive' />
//         Archive Old Messages
//       </Header>
//       <Modal.Content>
//         <p>
//           Your inbox is getting full, would you like us to enable automatic
//           archiving of old messages?
//         </p>
//       </Modal.Content>
//       <Modal.Actions>
//         <Button basic color='red' inverted onClick={() => setOpen(false)}>
//           <Icon name='remove' /> No
//         </Button>
//         <Button color='green' inverted onClick={() => setOpen(false)}>
//           <Icon name='checkmark' /> Yes
//         </Button>
//       </Modal.Actions>
//     </Modal>
//   )
// }

// export default ConfirmModal
