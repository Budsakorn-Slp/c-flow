import React from 'react'
import { withRouter } from 'react-router-dom'
import { translate } from 'react-switch-lang'
import { compose, lifecycle } from 'recompose'
import { connect } from 'react-redux'
import ViewPaymentTerm from '../views/viewPaymentTerm'
import HeaderForm from '../../component/headerForm'
import ModalConfirmRemove from '../../component/modalConfirmRemove'
import { deletePaymentTerm, loadAllPaymentTerm } from '../../../../../redux/actions/masterData/paymentTermAPI'
import { getPaymentTerms, getCanChangePaymentTerms } from '../../../../../redux/selectors/masterData/paymentTerm'

class PaymentTermController extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    viewFn = (id) => {
        this.props.history.replace(`/adminSetting/paymentTerm/view/${id}`)
    }

    crateFn = () => {
        this.props.history.replace(`/adminSetting/paymentTerm/create`)
    }

    updateFn = (id) => {
        this.props.history.replace(`/adminSetting/paymentTerm/update/${id}`)
    }

    deleteFn = (id) => {
        this.setState({ isOpenConfirmModal: true, rowDeleteId: id })
        // this.props.history.replace(`/adminSetting/leaveOutSite/update/${id}`)
    }

    backAction = () => {
        this.setState({ isOpenConfirmModal: false, rowDeleteId: '' })
    }

    removeAction = () => {
        const { rowDeleteId } = this.state
        this.props.deletePaymentTerm(rowDeleteId, this.doActionDelete)
    }

    doActionDelete = (res) => {
        this.backAction()
        this.props.loadAllPaymentTerm()
    }

    render() {
        const { t, paymentTerms, canChangePaymentTerms } = this.props
        const { isOpenConfirmModal } = this.state
        return (
            <React.Fragment>
                <ModalConfirmRemove
                    isOpenConfirmModal={isOpenConfirmModal}
                    close={this.backAction}
                    backFn={this.backAction}
                    remove={this.removeAction}
                />
                <HeaderForm
                    title={t('common.list') + ' ' + t('menu.paymentTerm')}
                    actionFn={this.crateFn}
                    buttonTitle={t('common.create')}
                    isShowButton={true}
                    isCanAction={canChangePaymentTerms}
                />
                <ViewPaymentTerm datas={paymentTerms} viewFn={this.viewFn} updateFn={this.updateFn} deleteFn={this.deleteFn} isCanAction={canChangePaymentTerms}/>
            </React.Fragment>
        )
    }
}

export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            paymentTerms: getPaymentTerms(state),
            canChangePaymentTerms: getCanChangePaymentTerms(state)
        }),
        (
            dispatch,
            {
                history,
                match: {
                    params: { id }
                }
            }
        ) => ({
            loadAllPaymentTerm() {
                dispatch(loadAllPaymentTerm())
            },
            deletePaymentTerm(id, action) {
                dispatch(deletePaymentTerm(id, action))
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.loadAllPaymentTerm()
        }
    })
)(PaymentTermController)
