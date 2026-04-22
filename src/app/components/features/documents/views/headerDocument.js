import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { generateCodeDocument, generateStatusDocument, statusColor } from '../../../../constant'
class HeaderDocument extends Component {
    constructor(props) {
        super(props)
        this.state = {}
    }
    render() {
        const { documentByID, isCreate, titleCode } = this.props
        return (
            <Fragment>
                <div className="w-full pt-[2px] relative">
                    <h1 className="text-center mb-4 font-semibold">
                        {documentByID && documentByID.document && !isCreate
                            ? `${generateCodeDocument(documentByID.documentCode)}`
                            : `${generateCodeDocument(titleCode)}`}
                    </h1>
                    <div className="flex justify-center">
                        <h1 className="text-center font-normal text-green-600">
                            {documentByID && documentByID.document && !isCreate ? `${documentByID.document.documentNo}` : ``}
                        </h1>
                        {documentByID && documentByID.document && !isCreate && (
                            <div className={`px-2 text-center font-semibold flex justify-center  min-w-fit w-[120px]`}>
                                <div className={`text-white px-2 py-1 rounded-lg  w-full ${statusColor(documentByID.documentStatus)}`}>
                                    {generateStatusDocument(documentByID.documentStatus)}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </Fragment>
        )
    }
}

export default translate(HeaderDocument)
