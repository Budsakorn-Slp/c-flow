import React from 'react';
import { translate } from 'react-switch-lang';
import { Button, Grid, Modal, Icon } from 'semantic-ui-react';
class modalConfirmByForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }
    render() {
        const { t, open, close, isClose, content, textModule, confirm, isMakeYourSelf, comfirmMessage, disableHeader, disableConfirmBtn } =
            this.props;

        return (
            <React.Fragment>
                <Modal
                    // basic
                    open={open}
                    onClose={close}
                    closeIcon={isClose}
                    className={'modalConfirm'}
                    size="tiny"
                >
                    <Modal.Header className="!px-4 !py-6 !font-bold !bg-slate-700 !text-white">
                        <Grid columns={2}>
                            <Grid.Column></Grid.Column>
                            <Grid.Column>
                                <div className="!flex !justify-end ">
                                    <Icon name="close" onClick={close} />
                                </div>
                            </Grid.Column>
                        </Grid>

                        {/* {t('common.delete')} */}
                        {/* <div className="boxImageClose" onClick={close}>
                            <img src={iconCloseModalError} alt="" />
                        </div> */}
                    </Modal.Header>
                    {/* <Header icon>
                    </Header> */}
                    <Modal.Content>
                        <Grid>
                            <Grid.Row columns={1} textAlign={'center'} className={'hdModal'}>
                                <Grid.Column>
                                    {/* <Icon name="warning" /> */}
                                    {/* <div className="boxImageClose" onClick={close}>
                                        <img src={iconCloseModalError} alt="" />
                                    </div> */}
                                </Grid.Column>
                            </Grid.Row>
                            {!disableHeader && (
                                <Grid.Row columns={1} textAlign={'center'} className={'contentModal'}>
                                    <Grid.Column>
                                        {/* <Icon name='warning' /> */}
                                        {comfirmMessage ? (
                                            <p className={'textModal'}>{comfirmMessage}</p>
                                        ) : (
                                            <React.Fragment>
                                                {isMakeYourSelf && <p className={'textModal'}>{`${t('tracker.makeYourSelf')}`}</p>}
                                                {!isMakeYourSelf && (
                                                    <p className={'textModal'}>{`${t('tracker.areYouSureTo')} ${textModule ? textModule : '-'} ${t(
                                                        'tracker.thisTask'
                                                    )}?`}</p>
                                                )}
                                            </React.Fragment>
                                        )}
                                    </Grid.Column>
                                </Grid.Row>
                            )}

                            <Grid.Row columns={1}>
                                <Grid.Column>{content}</Grid.Column>
                            </Grid.Row>
                            <Grid.Row columns={1} textAlign={'center'} className={'ftBar'}>
                                <Grid.Column>
                                    <Button className={'btaBaseColor btn'} disabled={disableConfirmBtn} onClick={confirm}>
                                        {/* <Icon name='checkmark' /> */}
                                        {this.props.yesText}
                                    </Button>
                                    <Button className={'btnError btn'} onClick={close}>
                                        {/* <Icon name='remove' />  */}
                                        {this.props.noText}
                                    </Button>
                                </Grid.Column>
                            </Grid.Row>
                        </Grid>
                    </Modal.Content>
                    {/* <Modal.Actions className='actionRow'>


                    </Modal.Actions> */}
                </Modal>
            </React.Fragment>
        );
    }
}

modalConfirmByForm.defaultProps = {
    isMakeYourSelf: false,
    isClose: true,
    yesText: 'Yes',
    noText: 'No',
    comfirmMessage: null,
    disableHeader: false,
    disableConfirmBtn: false
};

export default translate(modalConfirmByForm);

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
