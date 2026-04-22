import React from 'react';
import { Card, Image, Label } from 'semantic-ui-react';
import { translate } from 'react-switch-lang';

class CardContent extends React.Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { name, imgSrc, url } = this.props;
        return (
            <React.Fragment>
                {
                    <Card onClick={() => window.location.replace(url)}>
                        <Image src={imgSrc} wrapped ui={false} />
                        <Card.Content>
                            <Card.Header>{name}</Card.Header>
                            <Label as="a" color="red" tag>
                                
                                Require.
                            </Label>
                            <Card.Description>{/* {t('msCoating.description')} */}</Card.Description>
                        </Card.Content>
                    </Card>
                }
            </React.Fragment>
        );
    }
}
export default translate(CardContent);
