import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { Button, Modal, Transition, List, Ref, Sticky } from 'semantic-ui-react';
import { FieldCheckbox } from '../../share/inputForm';

class ModalSelectBranch extends React.Component {
    constructor(props) {
        super(props);
        const { selects } = props;
        let mapSelects = [];
        if (Array.isArray(selects)) {
            mapSelects = selects.map((s) => s);
        }
        this.state = {
            open: false,
            selectModal: mapSelects,
        };
    }

    mapListBranch = (branchs, selects) => {
        if (branchs.length > 0) {
            return (
                <div className="boxList">
                    <List divided relaxed>
                        <Sticky context={this.contextRef} styleElement={{ top: '45px' }}>
                            <List.Item key={'all'} className="listSelectAll">
                                <FieldCheckbox
                                    name={'all'}
                                    checked={selects.length === branchs.length}
                                    configCustom={{ subject: 'Select All' }}
                                    onChange={this.handleChangeCheckbox}
                                />
                            </List.Item>
                        </Sticky>
                        {branchs.map((b, i) => {
                            const select = selects.find((s) => s._id === b._id),
                                isChecked = select ? true : false;
                            return (
                                <List.Item key={i}>
                                    <FieldCheckbox name={b._id} checked={isChecked} configCustom={{ subject: b.text }} onChange={this.handleChangeCheckbox} />
                                </List.Item>
                            );
                        })}
                    </List>
                </div>
            );
        } else {
            return (
                <div className="boxList noResult">
                    <p>No Result</p>
                </div>
            );
        }
    };

    handleChangeCheckbox = (e, { name, checked }) => {
        let selects = this.state.selectModal,
            branchs = this.props.branchs;
        if (checked === false) {
            if (name === 'all') {
                selects = [];
            } else {
                const index = selects.findIndex((s) => s._id === name);
                if (index > -1) {
                    selects.splice(index, 1);
                }
            }
        } else {
            if (name === 'all') {
                selects = branchs;
            } else {
                const index = branchs.findIndex((s) => s._id === name);
                if (index > -1) {
                    selects.push(branchs[index]);
                }
            }
        }
        this.setState({
            selectModal: selects,
        });
    };

    contextRef = React.createRef();

    render() {
        const { open, trigger, branchs, onSubmit } = this.props;
        const { selectModal } = this.state;
        let mapBranchs = [];

        if (Array.isArray(branchs)) {
            mapBranchs = branchs;
        }

        return (
            <React.Fragment>
                <Transition.Group animation={'fade down'} duration={500}>
                    {open === true && (
                        <Modal open={open} size="mini">
                            <Modal.Header>
                                <p className="headerModal">Branchs</p>
                            </Modal.Header>
                            <Modal.Content scrolling>
                                <Modal.Description>
                                    <Ref innerRef={this.contextRef}>{this.mapListBranch(mapBranchs, selectModal)}</Ref>
                                </Modal.Description>
                            </Modal.Content>
                            <Modal.Actions>
                                <Button className="btn submit" disabled={selectModal.length === 0} onClick={() => onSubmit(selectModal)}>
                                    Ok
                                </Button>
                                <Button className="btn cancel" onClick={trigger}>
                                    Cancel
                                </Button>
                            </Modal.Actions>
                        </Modal>
                    )}
                </Transition.Group>
            </React.Fragment>
        );
    }
}

export default compose(
    withRouter,
    connect(
        (state, props) => ({}),
        (dispatch, { history }) => ({}),
    ),
    lifecycle({}),
)(ModalSelectBranch);
