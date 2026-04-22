import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { mdiArrowUp } from '@mdi/js'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
class ButtonBackToTop extends Component {
    constructor(props) {
        super(props)
        this.state = {}
    }
    onClickToTop = () => {
        window.scrollTo({top: 0, behavior: 'smooth'});
    }
    
    handleClickToTop = () => {
        this.props.onClickToTop();
    }
    render() {
        return (
            <Fragment>
                <Button className="btnBackToTop bg-opacity-75" onClick={this.handleClickToTop}>
                    <Icon path={mdiArrowUp} size={1} />
                    {/* <div className="textToTopBtn"> Back to top </div> */}
                </Button>
            </Fragment>
        )
    }
}

export default translate(ButtonBackToTop)
