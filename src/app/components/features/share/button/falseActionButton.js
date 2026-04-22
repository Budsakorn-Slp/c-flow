import React from 'react'
import { translate } from 'react-switch-lang'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { mdiArrowLeft, mdiClose } from '@mdi/js'

class FalseActionButton extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { t, text, backFn, closeIcon } = this.props
        return (
            <React.Fragment>
                <Button className="btnGray baseBtn" onClick={backFn}>
                    <div className="wrapperIconBtn">
                        <Icon path={closeIcon ? mdiClose : mdiArrowLeft} size={1.2} />
                    </div>
                    <div className="wrapperContentBtn textBtn">{text ? text : t('common.back')}</div>
                    {/* <div className="wrapperContentBtn lastIconBtn">
                        <Icon path={mdiChevronRight} size={1.5} />
                    </div> */}
                </Button>
            </React.Fragment>
        )
    }
}
FalseActionButton.defaultProps = {
    backFn: () => console.log('not function'),
    text: '',
    closeIcon: false
}
export default translate(FalseActionButton)
