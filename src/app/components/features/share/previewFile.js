/* eslint-disable jsx-a11y/iframe-has-title */
import React from 'react'
import { translate } from 'react-switch-lang'
import 'react-toastify/dist/ReactToastify.css'
// import FileDownload from './FileDownload'

class PreviewFile extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }
    render() {
        const { previewBase64 } = this.props
        return (
            <React.Fragment>
                <iframe src={`${previewBase64}`} width="100%" height="100%" frameborder="0"></iframe>
            </React.Fragment>
        )
    }
}
PreviewFile.defaultProps = {
    noShowButton: false
}
export default translate(PreviewFile)
