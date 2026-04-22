import React from 'react'
import { translate } from 'react-switch-lang'
import { Grid } from 'semantic-ui-react'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiPlus } from '@mdi/js'

class HeaderForm extends React.Component {
    render() {
        const { title, actionFn, buttonTitle, isShowButton, isCanAction } = this.props
        return (
            <React.Fragment>
                <Grid className={'headerForm'}>
                    <Grid.Row columns={2}>
                        <Grid.Column verticalAlign={'middle'}>
                            <h1>{title}</h1>
                        </Grid.Column>
                        {isShowButton && (
                            <Grid.Column textAlign={'right'}>
                                <div className="!flex !justify-end !mb-4 ">
                                    <Button className="btnBlue baseBtn" onClick={actionFn} disabled={!isCanAction}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiPlus} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn">{buttonTitle}</div>
                                        {/* <div className="wrapperContentBtn lastIconBtn">
                                            <Icon path={mdiChevronRight} size={1.5} />
                                        </div> */}
                                        <div></div>
                                    </Button>
                                </div>
                            </Grid.Column>
                        )}
                    </Grid.Row>
                </Grid>
            </React.Fragment>
        )
    }
}

HeaderForm.defaultProps = {
    title: '',
    actionFn: () => console.error('not function'),
    buttonTitle: '',
    isShowButton: false,
    isCanAction: false,
}

export default translate(HeaderForm)
