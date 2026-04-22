import React from 'react';
import { t, translate } from 'react-switch-lang';
import { Form,  Button, Checkbox } from 'semantic-ui-react';
class UpdateMenu extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    onClickSave = () => {
        this.props.onClickSave();
    };

    render() {
        const { datas } = this.props;

        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div>
                            <Form>
                                <Form.Group>
                                    <Form.Input
                                        label={t('menuSetting.team') + '(' + t('user.th') + ')'}
                                        placeholder={t('menuSetting.team') + '(' + t('user.th') + ')'}
                                        name="nameTh"
                                        value={datas.nameTh}
                                        width={8}
                                        onChange={this.props.onChange}
                                    />
                                    <Form.Input
                                        label={t('menuSetting.team') + '(' + t('user.en') + ')'}
                                        placeholder={t('menuSetting.team') + '(' + t('user.en') + ')'}
                                        name="nameEn"
                                        value={datas.nameEn}
                                        width={8}
                                        onChange={this.props.onChange}
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Input
                                        label={t('menuSetting.link')}
                                        placeholder={t('menuSetting.link')}
                                        name="redirectUrl"
                                        value={datas.redirectUrl}
                                        width={8}
                                        onChange={this.props.onChange}
                                    />
                                    <Form.Input
                                        label={t('menuSetting.menuTypeId')}
                                        placeholder={t('menuSetting.menuTypeId')}
                                        name="menuTypeId"
                                        value={datas.menuTypeId}
                                        width={8}
                                        onChange={this.props.onChange}
                                    />
                                </Form.Group>
                                <label>Can Favorite</label>
                                <Form.Input
                                    control={Checkbox}
                                    name="canFav"
                                    value={datas.canFav}
                                    checked={datas.canFav}
                                    onChange={this.props.onChange}
                                />
                            </Form>
                        </div>
                        <div className="flex justify-end">
                            <div>
                                <Button size="big" color="blue" onClick={() => this.onClickSave()}>
                                    {t('common.save')}
                                </Button>
                            </div>
                            <div>
                                <Button size="big" color="red" onClick={this.props.onClickBack}>
                                    {t('common.cancel')}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default translate(UpdateMenu);
