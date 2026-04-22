import React from 'react';
import { Button, Icon } from 'semantic-ui-react';
import ActionModal from '../modal/actionModal';
import { translate } from 'react-switch-lang';

class ButtonTable extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            open: false,
        };
    }

    triggerModal = () => this.setState({ open: !this.state.open });

    submit = () => {
        this.setState({ open: false });
        this.props.action();
    };

    render() {
        const { open } = this.state;
        const { type, isModal, configModal, configButton, t, hasCustomStyle, className } = this.props;

        let classBtn = '',
            iconBtn = '',
            title = '';

        switch (type) {
            case 'view':
                iconBtn = 'eye';
                classBtn = 'iconView';
                title = t('button.view');
                break;
            case 'update':
                iconBtn = 'edit';
                classBtn = 'iconUpdate';
                title = t('button.edit');
                break;
            case 'change':
                iconBtn = 'key';
                classBtn = 'iconChange';
                title = t('button.changePassword');
                break;
            case 'delete':
                iconBtn = 'ban';
                classBtn = 'iconDelete';
                title = t('button.delete');
                break;
            default:
                break;
        }

        return (
            <React.Fragment>
                {!hasCustomStyle && (
                    <Button
                        size="medium"
                        title={title}
                        icon
                        onClick={isModal === true ? this.triggerModal : this.submit}
                        className={classBtn}
                        {...configButton}
                    >
                        <Icon name={iconBtn} />
                    </Button>
                )}
                {hasCustomStyle && <div className={className} isModal={true} onClick={isModal === true ? this.triggerModal : this.submit}></div>}
                <ActionModal {...configModal} open={open} close={this.triggerModal} submit={this.submit} />
            </React.Fragment>
        );
    }
}

export default translate(ButtonTable);
