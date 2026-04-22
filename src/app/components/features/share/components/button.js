import React from 'react';
import Button from '@material-ui/core/Button';
import Icon from '@mdi/react';
import { mdiClose, mdiCheck, mdiFileSign, mdiSendOutline, mdiAlertOctagramOutline, mdiArrowLeft } from '@mdi/js';

class ButtonComp extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
        };
    }
    render() {
        return (
            <React.Fragment>
                <div className="mt-4">
                    
                    <Button className="btnRed baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiClose} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Reject</div>
                        
                    </Button>
                    <Button className="btnBlue baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiCheck} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Submit</div>
                        
                    </Button>
                    <Button className="btnGreen baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiCheck} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Approve</div>
                        
                    </Button>
                    <Button className="btnPeach baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiFileSign} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Request</div>
                        
                    </Button>
                    <Button className="btnPurple baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiSendOutline} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Send</div>
                        
                    </Button>
                    <Button className="btnYellow baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiAlertOctagramOutline} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Warning</div>
                        
                    </Button>
                    <Button className="btnGray baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiArrowLeft} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Back</div>
                        
                    </Button>
                    <Button className="btnSky baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiArrowLeft} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Back</div>
                        
                    </Button>
                    <Button className="btnSoftGreen baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiArrowLeft} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Back</div>
                        
                    </Button>
                    <Button className="btnWhite baseBtn">
                        <div className="wrapperIconBtn">
                            <Icon path={mdiArrowLeft} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">Back</div>
                        
                    </Button>
                </div>
            </React.Fragment>
        );
    }
}

ButtonComp.default = {};
export default ButtonComp;
