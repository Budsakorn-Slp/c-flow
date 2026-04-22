import React from "react";
import { translate } from "react-switch-lang";
import Button from '@material-ui/core/Button';
import Icon from '@mdi/react';
import { mdiCheck } from '@mdi/js'; //mdiChevronRight

class TrueActionButton extends React.Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    render() {
        const { t, text, right } = this.props
        return (
            <React.Fragment>
                <Button onClick={this.props.submitData} className={`btnBlue baseBtn${right ? " right" : ""}`} disabled={this.props.valueCheckButton}>
                    <div className="wrapperIconBtn">
                        <Icon path={mdiCheck} size={1.2} />
                    </div>
                    <div className="wrapperContentBtn textBtn">{text ? text : t('common.save')}</div>
                    {/* <div className="wrapperContentBtn lastIconBtn">
                        <Icon path={mdiChevronRight} size={1.5} />
                    </div> */}
                </Button>
            </React.Fragment>
        )
    }

}
TrueActionButton.defaultProps = {
    submitData: () => console.log("not function"),
    valueCheckButton: false,
    text: null,
    right: false
}
export default translate(TrueActionButton)