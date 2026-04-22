import React from 'react'
import { translate } from 'react-switch-lang'
import ConfirmModal from '../../share/modal/confirmModal'
import { Grid } from 'semantic-ui-react'
import Button from '@material-ui/core/Button';
import Icon from '@mdi/react';
import { mdiCheck, mdiArrowLeft } from '@mdi/js';



class ModalConfirmRemove extends React.Component {


    render() {
        const { t, isOpenConfirmModal, backFn, close, remove } = this.props
        return (
            <ConfirmModal
                open={isOpenConfirmModal}
                close={close}
                isClose={true}
                content={<Grid>
                    <Grid.Row>
                        <Grid.Column textAlign={'center'}>
                            <h1>{t('common.areYouSureRemove')}</h1>
                        </Grid.Column>
                    </Grid.Row>
                    <Grid.Row>
                        <Grid.Column textAlign={'center'}>
                            {/* <p>{t('common.areYouSureRemove')}</p> */}
                            <div className="flex justify-center">

                                <Button onClick={remove} className="btnBlue baseBtn">
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiCheck} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn">{t('common.yes')}</div>
                                    <div></div>
                                </Button>


                                <Button className="btnGray baseBtn" onClick={backFn}>
                                    <div className="wrapperIconBtn">
                                        <Icon path={mdiArrowLeft} size={1.2} />
                                    </div>
                                    <div className="wrapperContentBtn textBtn">{t('common.no')}</div>
                                    <div></div>
                                </Button>
                            </div>
                        </Grid.Column>
                    </Grid.Row>

                </Grid>}

            />
        )
    }
}

export default translate(ModalConfirmRemove)