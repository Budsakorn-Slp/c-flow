import React from 'react';
import { Grid, List } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class SystemInfoModal extends React.Component {
    render() {
        const { t } = this.props;
        return (
            <React.Fragment>
                <div className="module info">
                    <h2 className="marginBottom20">{t('systemInfo.headerTitle')}</h2>
                    <Grid>
                        <Grid.Row>
                            <Grid.Column width={16}>
                                <div className="subject">{t('systemInfo.version')} 1.0.0</div>
                                <div className="content">
                                    <List as="ol">
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.100-1')}
                                        </List.Item>
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.100-2')}
                                        </List.Item>
                                    </List>
                                </div>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                            <Grid.Column width={16}>
                                <div className="subject">{t('systemInfo.version')} 1.1.0</div>
                                <div className="content">
                                    <List as="ol">
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.110-1')}
                                        </List.Item>
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.110-2')}
                                        </List.Item>
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.110-3')}
                                        </List.Item>
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.110-4')}
                                        </List.Item>
                                    </List>
                                </div>
                            </Grid.Column>
                        </Grid.Row>
                        <Grid.Row>
                            <Grid.Column width={16}>
                                <div className="subject">{t('systemInfo.version')} 1.2.0</div>
                                <div className="content">
                                    <List as="ol">
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.120-1')}
                                        </List.Item>
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.120-2')}
                                        </List.Item>
                                        <List.Item as="li" value="*">
                                            {t('systemInfo.120-3')}
                                        </List.Item>
                                    </List>
                                </div>
                            </Grid.Column>
                        </Grid.Row>
                    </Grid>
                </div>
            </React.Fragment>
        );
    }
}

export default translate(SystemInfoModal);
