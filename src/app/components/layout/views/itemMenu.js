import React from 'react';
import { Icon } from 'semantic-ui-react';

class GenerateItemMenu extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const {
            fn,
            data: { onClickExpand, expand },
            icon: { name, color, size },
            menuName,
        } = this.props;

        return (
            <React.Fragment>
                <div className="item line"></div>
                <div className={`item`}>
                    <div className="itemIcon">
                        {expand ? (
                            <React.Fragment>
                                <div className="imageItem" onClick={fn}>
                                    <Icon name={name} color={color} size={size} className="cursorPointer" />
                                </div>
                                <div className="contentItem" onClick={fn}>
                                    <div className="headerText">
                                        <p>{menuName}</p>
                                    </div>
                                </div>
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <div className="" onClick={onClickExpand}>
                                    <Icon name={name} color={color} size={size} className="cursorPointer" />
                                </div>
                            </React.Fragment>
                        )}
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default GenerateItemMenu;
