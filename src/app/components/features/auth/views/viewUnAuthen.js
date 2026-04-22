import React from 'react';
import { translate } from 'react-switch-lang';
import { Grid, Form, Image } from 'semantic-ui-react';

class ViewUnAuthen extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    toHome = () => {
        this.props.history.push(`/`);
    };

    render() {
        const { t } = this.props;
        return (
            <div>
                <div style={{ marginTop: '5vh' }}>
                    <div>
                        <Form onKeyPress={this.onKeyPress}>
                            <Grid>
                                <Grid.Row>
                                    <Grid.Column width={16} textAlign="center">
                                        <div className="pageNotFound">
                                            <Image src={'../assets/images/warning.png'} />
                                            <h1 className="char404">401</h1>
                                            <h1>{t('common.unauthen')}</h1>
                                        </div>
                                    </Grid.Column>
                                </Grid.Row>
                            </Grid>
                        </Form>
                    </div>
                </div>
            </div>
        );
    }
}

export default translate(ViewUnAuthen);
