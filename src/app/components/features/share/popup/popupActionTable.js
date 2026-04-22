import React from 'react';
import { Icon, Popup } from 'semantic-ui-react';

class PopupActionTable extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { actions, content } = this.props;
        return (
            <React.Fragment>
                <Popup
                    hideOnScroll={true}
                    position="top right"
                    trigger={<Icon name="ellipsis vertical" className="iconMenuRowTable" />}
                    content={
                        <React.Fragment>
                            {content}
                            {actions}
                        </React.Fragment>
                    }
                    on="click"
                />
            </React.Fragment>
        );
    }
}

export default PopupActionTable;
