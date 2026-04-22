import React from 'react';
import { Form, Button,  Checkbox } from 'semantic-ui-react';
import { t, translate } from 'react-switch-lang';

class CrateMenuView extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            nameTh: '',
            nameEn: '',
            menuTypeId: '',
            redirectUrl: '',
            canFav: false
        };
    }
    onChange = (e, { name, value, checked }) => {
        if (name !== 'canFav') {
            this.setState({ [name]: value });
        } else {
            this.setState({ [name]: checked });
        }
    };
    onClickSave = () => {
        const { nameTh, nameEn,redirectUrl, canFav } = this.state;

        let body = {
            nameTh: nameTh,
            nameEn: nameEn,
            redirectUrl: redirectUrl,
            canFav: canFav
        };
        this.props.onCreateMenu(body);
    };

    render() {
        const {  nameTh, nameEn, redirectUrl, canFav } = this.state;
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div>
                            <div className="text-black text-4xl">{t('common.create')}</div>
                            <hr className="my-4" />
                            <br></br>

                            <Form>
                                <Form.Group>
                                    <Form.Input
                                        label={t('menuSetting.team') + '(' + t('user.th') + ')'}
                                        placeholder={t('menuSetting.team') + '(' + t('user.th') + ')'}
                                        name="nameTh"
                                        value={nameTh}
                                        width={8}
                                        onChange={this.onChange}
                                    />
                                    <Form.Input
                                        label={t('menuSetting.team') + '(' + t('user.en') + ')'}
                                        placeholder={t('menuSetting.team') + '(' + t('user.en') + ')'}
                                        name="nameEn"
                                        value={nameEn}
                                        width={8}
                                        onChange={this.onChange}
                                    />
                                </Form.Group>

                                <Form.Group>
                                    <Form.Input
                                        label={t('menuSetting.link')}
                                        placeholder={t('menuSetting.link')}
                                        name="redirectUrl"
                                        value={redirectUrl}
                                        width={8}
                                        onChange={this.onChange}
                                    />
                                </Form.Group>
                                <label className="text-black">Can Favorite</label>
                                <Form.Input control={Checkbox} name="canFav" value={canFav} checked={canFav} onChange={this.onChange} />
                            </Form>
                            <div className="flex justify-end">
                                <Button className="saveButton" onClick={this.onClickSave} disabled={!nameTh || !nameEn || !redirectUrl}>
                                    {t('common.save')}
                                </Button>
                                <Button className="backButton" onClick={this.props.onClickBack}>
                                    {t('common.back')}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default translate(CrateMenuView);
