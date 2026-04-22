import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import 'react-toastify/dist/ReactToastify.css'
import ComingSoonPage from '../../share/comingSoonPage'
import DocumentMemoCreateController from './documentMemoController'
import DocumentOutOfSiteItemController from './documentOutOfSiteItemController'
import DocumentSellerRegisterController from './documentSellerRegisterController'
import DocumentFinanceWithdrawMoneyController from './documentFinanceWithdrawMoneyController'
import DocumentApproveToLeaveCompany from './documentApproveToLeaveCompany'
import DocumentITRequestController from './documentITRequestController'
import DocumentCustomerEntertainController from './documentCustomerEntertainController'
import DocumentVehicleReimbursementController from './documentVehicleReimbursementController'
import DocumentCreditTermController from './documentCreditTermController'
import DocumentTranferController from './documentTranferController'
import DocumentPurchaseRequest from './documentPurchaseRequest'
import DocumentCutPropertiesController from './documentCutPropertiesController'
import DocumentRequestPropertiesController from './documentRequirePropertiesController'
import { createDocument } from '../../../../redux/actions/document'
import { getLanguage } from 'react-switch-lang'
class DocumentTypeController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            code: '',
            isCreate: true
        }
    }
    componentDidMount() {
        let code = this.props.match.params.code
        this.setState({ code: code })
    }
    onClickBackPage = () => {
        this.props.history.replace('/documents')
    }
    backHomePage = () => {
        this.props.history.replace('/home')
    }
    onSuccessCrate = (returnData) => {
        const { data, result } = returnData
        if (data && result) {
            this.props.history.replace('/documents')
        }
    }
    callCreateDocument = (code, body) => {
        this.props.createDocument(code, body, this.onSuccessCrate)
    }
    onClickBackPage = () => {
        this.props.history.replace('/documents')
    }

    render() {
        const { code, isCreate } = this.state
        const isThLanguage = getLanguage() === 'th'
        if (code === 'gnMemo') {
            return (
                <React.Fragment>
                    <DocumentMemoCreateController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'gnChangeWareHouse') {
            return (
                <React.Fragment>
                    <DocumentOutOfSiteItemController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'pcRegister') {
            return (
                <React.Fragment>
                    <DocumentSellerRegisterController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'hrLeaveOutsite') {
            return (
                <React.Fragment>
                    <DocumentApproveToLeaveCompany isCreate={isCreate} />
                </React.Fragment>
            )
        }
        if (code === 'fnWithdraw') {
            return (
                <React.Fragment>
                    <DocumentFinanceWithdrawMoneyController isCreate={isCreate} />
                </React.Fragment>
            )
        }
        if (code === 'itDocument') {
            return (
                <React.Fragment>
                    <DocumentITRequestController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'fnCustomerEntertain') {
            return (
                <React.Fragment>
                    <DocumentCustomerEntertainController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'fnTransport') {
            return (
                <React.Fragment>
                    <DocumentVehicleReimbursementController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'fnCustomerCreditTerm') {
            return (
                <React.Fragment>
                    <DocumentCreditTermController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'amRequestAsset') {
            return (
                <React.Fragment>
                    <DocumentRequestPropertiesController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'amCutoffAsset') {
            return (
                <React.Fragment>
                    <DocumentCutPropertiesController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'amTranfer') {
            return (
                <React.Fragment>
                    <DocumentTranferController
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        }
        if (code === 'pcRequest') {
            return (
                <React.Fragment>
                    <DocumentPurchaseRequest
                        isCreate={isCreate}
                        callCreateDocument={this.callCreateDocument}
                        onClickBackPage={this.onClickBackPage}
                        isThLanguage={isThLanguage}
                    />
                </React.Fragment>
            )
        } else {
            return (
                <React.Fragment>
                    <ComingSoonPage backHomePage={this.backHomePage} />
                </React.Fragment>
            )
        }
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({}),
        (dispatch) => ({
            createDocument(code, body, action) {
                dispatch(createDocument(code, body, action))
            }
        })
    ),
    lifecycle({})
)(DocumentTypeController)
