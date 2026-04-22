import React from 'react';
import { Grid } from 'semantic-ui-react';

const HeaderPage = ({ text }) => (
    <Grid>
        <Grid.Row>
            <Grid.Column width={16}>
                <div className="boxHeaderPage">
                    <p>{text}</p>
                </div>
            </Grid.Column>
        </Grid.Row>
    </Grid>
);

export default HeaderPage;
