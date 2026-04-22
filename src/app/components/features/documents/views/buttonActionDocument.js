import React, { Component, Fragment } from 'react'
import 'react-datepicker/dist/react-datepicker.css'
import { translate } from 'react-switch-lang'
import { mdiCheck, mdiClose, mdiArrowLeft, mdiNoteEditOutline, mdiContentSaveCheckOutline, mdiFileQuestionOutline, mdiAccountSwitch } from '@mdi/js'
import Button from '@material-ui/core/Button'
import Icon from '@mdi/react'
import { checkArrayAlready } from '../../../../constant'
import { Modal, Dropdown, Transition } from 'semantic-ui-react'
class ButtonActionDocument extends Component {
    constructor(props) {
        super(props)
        this.state = {
            delegatePerson: '',
            modalDelegate: false
        }
    }
    checkHasValue = (disabledOptions) => {
        let result = checkArrayAlready(disabledOptions) ? disabledOptions.every((element) => element) : true
        return !result
    }
    checkValueNotEmpArrayProjectMember = (datas) => {
        if (checkArrayAlready(datas)) {
            const allValuesValid = datas.every((val) => val.memberRoleId !== undefined)
            return !allValuesValid
        } else {
            return true
        }
    }
    disabledOption = () => {
        const { disabledOptions, documentName, otherOptions } = this.props
        if (documentName === 'PurchaseRegister')
            return this.checkHasValue(disabledOptions) || !otherOptions.selectedDocument.some((element) => element)
        if (documentName === 'fnCustomerEntertain')
            return this.checkHasValue(disabledOptions) || !checkArrayAlready(otherOptions.contacts) || this.checkHasValue(otherOptions.contacts)
        if (documentName === 'fnTransport')
            return this.checkHasValue(disabledOptions) || !checkArrayAlready(otherOptions.locations) || this.checkHasValue(otherOptions.locations)
        if (documentName === 'fnCustomerCreditTerm') return this.checkHasValue(disabledOptions)
        if (documentName === 'itReqAsset') return this.checkHasValue(disabledOptions)
        if (documentName === 'gnMemo') return this.checkHasValue(disabledOptions) || !checkArrayAlready(otherOptions.datas)
        if (documentName === 'amTranfer') return this.checkHasValue(disabledOptions) || !checkArrayAlready(otherOptions.listSelected)
        if (documentName === 'amRequestAsset') return this.checkHasValue(disabledOptions) || !checkArrayAlready(otherOptions.listSelected)
        if (documentName === 'gnChangeWareHouse') return this.checkHasValue(disabledOptions) || !checkArrayAlready(otherOptions.listSelected)
        if (documentName === 'hrLeaveOutsite') return this.checkHasValue(disabledOptions)
        if (documentName === 'fnWithdraw') return this.checkHasValue(disabledOptions) || this.checkHasValue(disabledOptions)
        if (documentName === 'project')
            return (
                this.checkValueNotEmpArrayProjectMember(otherOptions.members) ||
                this.checkHasValue(disabledOptions) ||
                !checkArrayAlready(otherOptions.datas)
            )
    }
    onClickSubmit = () => {
        this.props.onClickSubmit()
    }
    onClickCancelDocument = () => {
        this.props.onClickCancelDocument()
    }
    onClickApproveDocument = () => {
        this.props.onClickApproveDocument()
    }
    onClickOpenDialogMessage = () => {
        this.props.onClickOpenDialogMessage('Question')
    }
    onClickOpenDialogReject = () => {
        this.props.onClickOpenDialogMessage('Reject')
    }
    onClickSubmitDocument = () => {
        this.props.onClickSubmitDocument()
    }
    onClickDelegateDocument = () => {
        const { delegatePerson } = this.state
        this.props.onClickDelegateDocument(delegatePerson)
        setTimeout(() => {
            this.closeModalDelegate()
        }, 1000)
    }
    onClickBackPage = () => {
        this.props.onClickBackPage()
    }
    onClickNeedUpdate = () => {
        this.props.onClickNeedUpdate()
    }
    onOpenDelegate = () => {
        this.setState({ modalDelegate: true, onOpenDelegate: '' })
    }
    closeModalDelegate = () => {
        this.setState({ modalDelegate: false })
    }
    onChangeDropdown = (e, { name, value }) => {
        this.setState({ [name]: value })
    }
    render() {
        const { t, documentByID, isCreate, allUser, canEditDocument } = this.props
        const { delegatePerson, modalDelegate } = this.state
        return (
            <Fragment>
                <div className="mainForm lg:!flex-row flex-col document-button">
                    {documentByID && documentByID.canEdit && canEditDocument && (
                        <Button className="btnBlue baseBtn" onClick={this.onClickNeedUpdate} disabled={this.disabledOption()}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiNoteEditOutline} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.update')}</div>
                        </Button>
                    )}
                    {documentByID && documentByID.canEdit && !canEditDocument && (
                        <Button className="btnBlue baseBtn" onClick={this.onClickSubmit} disabled={this.disabledOption()}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiNoteEditOutline} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.updateData')}</div>
                        </Button>
                    )}
                     {documentByID && documentByID.canEdit && !canEditDocument && (
                        <Button className="btnGray baseBtn" onClick={this.onClickNeedUpdate}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiClose} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.cancelUpdate')}</div>
                        </Button>
                    )}
                    {!isCreate && documentByID && documentByID.isShowDelegateButton && canEditDocument && (
                        <Button className="btnOrange baseBtn" onClick={this.onOpenDelegate} disabled={this.disabledOption()}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiAccountSwitch} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.delegate')}</div>
                        </Button>
                    )}
                    {!isCreate && documentByID && documentByID.isShowSubmitButton && canEditDocument && (
                        <Button className="btnGreen baseBtn" onClick={this.onClickSubmitDocument} disabled={this.disabledOption()}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiCheck} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.submit')}</div>
                        </Button>
                    )}
                    {!isCreate && documentByID && documentByID.isShowQuestionButton && canEditDocument && (
                        <Button className="btnPurple baseBtn" onClick={this.onClickOpenDialogMessage}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiFileQuestionOutline} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.question')}</div>
                        </Button>
                    )}
                    {!isCreate && documentByID && documentByID.isShowRejectButton && canEditDocument && (
                        <Button className="btnRed baseBtn" onClick={this.onClickOpenDialogReject}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiClose} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.reject')}</div>
                        </Button>
                    )}
                    {!isCreate && documentByID && documentByID.isShowApproveButton && canEditDocument && (
                        <Button className="btnBlue baseBtn" onClick={this.onClickApproveDocument}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiCheck} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.approve')}</div>
                        </Button>
                    )}
                    {!isCreate && documentByID && documentByID.isShowCancelButton && canEditDocument && (
                        <Button className="btnRed baseBtn" onClick={this.onClickCancelDocument}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiClose} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn">{t('button.cancel')}</div>
                        </Button>
                    )}
                    {isCreate && (
                        <Button className="btnBlue baseBtn" onClick={this.onClickSubmit} disabled={this.disabledOption()}>
                            <div className="wrapperIconBtn">
                                <Icon path={mdiContentSaveCheckOutline} size={1.2} />
                            </div>
                            <div className="wrapperContentBtn textBtn"> {t('button.save')}</div>
                        </Button>
                    )}
                    <Button className="btnGray baseBtn" onClick={this.onClickBackPage}>
                        <div className="wrapperIconBtn">
                            <Icon path={mdiArrowLeft} size={1.2} />
                        </div>
                        <div className="wrapperContentBtn textBtn">{t('button.back')}</div>
                    </Button>
                    <Transition visible={modalDelegate} animation="scale" duration={500}>
                        <Modal onClose={this.closeModalDelegate} open={modalDelegate} closeOnDimmerClick={false} closeIcon>
                            <div className="w-full p-6">
                                <h1 className="text-center">{t('user.delegate')}</h1>
                                <div className="relative mb-4">
                                    <p className="text-2xl mb-1 ">{t('user.delegate')}</p>
                                    <Dropdown
                                        onChange={this.onChangeDropdown}
                                        placeholder={t('user.delegate')}
                                        fluid
                                        selection
                                        options={allUser}
                                        search
                                        name="delegatePerson"
                                        value={delegatePerson}
                                        clearable
                                    />
                                </div>

                                <div className="flex justify-center">
                                    <Button className="btnBlue baseBtn " onClick={this.onClickDelegateDocument} disabled={!delegatePerson}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiCheck} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn">{t('common.submit')}</div>
                                    </Button>
                                    <Button className="btnRed baseBtn" onClick={this.closeModalDelegate}>
                                        <div className="wrapperIconBtn">
                                            <Icon path={mdiClose} size={1.2} />
                                        </div>
                                        <div className="wrapperContentBtn textBtn">{t('common.cancel')}</div>
                                    </Button>
                                </div>
                            </div>
                        </Modal>
                    </Transition>
                </div>
            </Fragment>
        )
    }
}

export default translate(ButtonActionDocument)
