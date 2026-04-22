import React from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { compose, lifecycle } from 'recompose';
import { translate } from 'react-switch-lang';
// import { Grid, List } from 'semantic-ui-react'
import { setError } from '../../../../redux/actions/actionsCallAPI';
import { getErrorList } from '../../../../redux/selectors/selectorCallAPI';
import AlertModal from '../modal/alertModal';

class ModalErrorNoSuccess extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { errorList } = this.props;

        let openModal = false,
            mapErrorList = [];
        if (errorList && Array.isArray(errorList) && errorList.length > 0) {
            mapErrorList = errorList.filter((e) => e.isShow === false);
            if (mapErrorList.length > 0) {
                openModal = true;
            }
        }

        return (
            <React.Fragment>
                <AlertModal
                    open={openModal}
                    // close={this.onClose}
                    content={
                        <div className="module modalErrorOnSuccess">
                            <div className="messageParent">
                                {mapErrorList.map((e, i) => {
                                    return (
                                        <div className="content" key={i}>
                                            <p>
                                                #{e.statusCode} {e.statusText}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    }
                    actions={[{ text: 'OK', className: 'btn submit', action: () => this.props.setError(errorList, null, true) }]}
                />
            </React.Fragment>
        );
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            errorList: getErrorList(state),
        }),
        (dispatch, { history }) => ({
            setError(errorList, newError, isShow) {
                dispatch(setError(errorList, newError, isShow));
            },
        }),
    ),
    lifecycle({
        componentDidMount() {
            // this.props.setError(this.errorList, { code: '000000', message: '000000' }, false)
        },
    }),
)(ModalErrorNoSuccess);
