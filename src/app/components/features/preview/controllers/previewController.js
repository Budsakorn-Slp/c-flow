import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import PreviewFile from '../../share/previewFile'
class PreviewController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            previewBase64: ''
        }
    }
    componentDidMount() {
        let info = JSON.parse(sessionStorage.getItem('previewInfo'))
        console.log('info', info)
        this.setState({ previewBase64: info.base64 })
    }
    render() {
        const { previewBase64 } = this.state
        if (previewBase64) {
            return (
                <React.Fragment>
                    <PreviewFile previewBase64={previewBase64} />
                </React.Fragment>
            )
        } else {
            return <React.Fragment></React.Fragment>
        }
    }
}

export default compose(withRouter, translate, connect(), lifecycle({}))(PreviewController)
