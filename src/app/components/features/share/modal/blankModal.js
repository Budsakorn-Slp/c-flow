import React from 'react';
import { Button, Grid, Header, Icon, Modal } from 'semantic-ui-react';

class BlankModal extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { open, close, isClose, content } = this.props;
        return (
            <React.Fragment>
                <Modal
                    basic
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
                                <Grid.Column>{content}</Grid.Column>
                            </Grid.Row>
                        </Grid>
                    </Modal.Content>
                    <Modal.Actions>
                        <Button basic color="red" inverted style={{ borderRadius: '100%', height: '6.5vh', width: '6vw' }} onClick={close}>
                            <Icon name="close" style={{ marginLeft: '-1.2vh' }} />
                        </Button>
                        {/* <Button color='green' inverted onClick={submitData}>
                            <Icon name='checkmark' /> Yes
                        </Button> */}
                    </Modal.Actions>
                </Modal>
            </React.Fragment>
        );
    }
}

BlankModal.defaultProps = {
    isClose: true,
};
export default BlankModal;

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
