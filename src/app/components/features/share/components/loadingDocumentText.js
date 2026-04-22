import React from 'react'

class LoadingDocumentText extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            depatranprop: ''
        }
    }
    render() {
        return (
            <React.Fragment>
                <div className="wrapper-loading-text">
                    <div className="wrap-text">
                        <p className='text-shine'>Loading Document..</p>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

LoadingDocumentText.default = {}
export default LoadingDocumentText
