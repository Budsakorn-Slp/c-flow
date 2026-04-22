import React from 'react';
import { translate } from 'react-switch-lang';
import PropertyTransferDocumentsView from '../../share/formDocument/generalAdmin/01_propertyTransferDocuments';
import AdministrativeRequisitionDocumentView from '../../share/formDocument/generalAdmin/02_administrativeRequisitionDocument';
import PropertyCutDocumentView from '../../share/formDocument/generalAdmin/03_propertyCutDocument';

import VehicleReimbursementDocuments from '../../share/formDocument/finance/01_vehicleReimbursementDocuments';
import ApproveParty from '../../share/formDocument/finance/02_approveParty';
import WithdrawMoney from '../../share/formDocument/finance/03_withdrawMoney';
import DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers from '../../share/formDocument/finance/04_documentsRequestingRegistrationAndRequestingCreditTermsForCustomers';

import MemoView from '../../share/formDocument/core/01_memo';
import CompanyImportCertificateView from '../../share/formDocument/core/02_outOfSiteItemRequisitionDocuments';

import ApproveToLeaveTheCompany from '../../share/formDocument/hr/01_approveToLeaveTheCompany';

import RequestUseaComputer from '../../share/formDocument/it/01_requestUserComputer';
import ComputerAndEquipmentRequisition from '../../share/formDocument/it/02_computerAndEquipmentRequisition';
import RequestSoftwareInstallation from '../../share/formDocument/it/03_requestSoftwareInstallation';
import PickUpEquipmen from '../../share/formDocument/it/04_pickupEquipmen';
import InternalRecords from '../../share/formDocument/it/05_internalRecords';
import TransferDocuments from '../../share/formDocument/it/06_TransferDocuments';

import RegistrationOfProductNumber from '../../share/formDocument/npi/01_registrationOfProductNumber';
import ProductionInternalMemo from '../../share/formDocument/npi/02_productionInternalMemo';

import SellerRegistration from '../../share/formDocument/purchase/01_sellerRegistration';
import BudgetCheckPurchaseRequest from '../../share/formDocument/purchase/02_budgetCheckPurchaseRequest';
class AllFormViews extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: ''
        };
    }

    render() {
        return (
            <React.Fragment>
                <div className="bg-gray-100 py-8">
                    {/* _________________________________________________________________________ */}
                    {/* GeneralAdmin Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">General Admin Document (เอกสารฝ่ายธุรการ)</p>
                            <div className="text-center text-2xl">01_propertyTransferDocuments (เอกสารโอนย้ายทรัพย์สิน)</div>
                            <PropertyTransferDocumentsView />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">General Admin Document (เอกสารฝ่ายธุรการ)</p>
                            <div className="text-center text-2xl">02_administrativeRequisitionDocument (เอกสารเบิกของธุรการ)</div>
                            <AdministrativeRequisitionDocumentView />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">General Admin Document (เอกสารฝ่ายธุรการ)</p>
                            <div className="text-center text-2xl">03_propertyCutDocument (เอกสารตัดทรัพย์สิน)</div>
                            <PropertyCutDocumentView />
                        </div>
                    </div>
                    {/* _________________________________________________________________________ */}
                    {/* Finance Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Finance Document (เอกสารฝ่ายบัญชี)</p>
                            <div className="text-center text-2xl">01_vehicleReimbursementDocuments (เอกสารเบิกค่าพาหนะ)</div>
                            <VehicleReimbursementDocuments />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Finance Document (เอกสารฝ่ายบัญชี)</p>
                            <div className="text-center text-2xl">02_approveParty (เอกสารขออนุมัติเลี้ยงรับรอง)</div>
                            <ApproveParty />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Finance Document (เอกสารฝ่ายบัญชี)</p>
                            <div className="text-center text-2xl">03_withdrawMoney (เอกสารใบเบิกเงิน)</div>
                            <WithdrawMoney />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Finance Document (เอกสารฝ่ายบัญชี)</p>
                            <div className="text-center text-2xl">
                                04_documentsRequestingRegistrationAndRequestingCreditTermsForCustomers (เอกสารขอขึ้นทะเบียนและขอเครดิตเทอมลูกค้า)
                            </div>
                            <DocumentsRequestingRegistrationAndRequestingCreditTermsForCustomers />
                        </div>
                    </div>
                    {/* _________________________________________________________________________ */}
                    {/* CORE Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Core Document (เอกสารส่วนกลาง)</p>
                            <div className="text-center text-2xl">01_memo (เอกสาร memo)</div>
                            <MemoView />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Core Document (เอกสารส่วนกลาง)</p>
                            <div className="text-center text-2xl">02_outOfSiteItemRequisitionDocuments (ใบนำของออกบริษัท)</div>
                            <CompanyImportCertificateView />
                        </div>
                    </div>
                    {/* _________________________________________________________________________ */}
                    {/* HR Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">HR Document (เอกสารฝ่ายบุคคล)</p>
                            <div className="text-center text-2xl">01_approveToLeaveTheCompany (เอกสารขออนุมัติเพื่อออกนอกบริษัท)</div>
                            <ApproveToLeaveTheCompany />
                        </div>
                    </div>
                    {/* _________________________________________________________________________ */}
                    {/* IT Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">IT Document (เอกสารฝ่าย it)</p>
                            <div className="text-center text-2xl">01_requestUserComputer (ขอสิทธิการใช้งานคอมพิวเตอร์)</div>
                            <RequestUseaComputer />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">IT Document (เอกสารฝ่าย it)</p>
                            <div className="text-center text-2xl">02_computerAndEquipmentRequisition (ใบเบิกคอมพิวเตอร์และอุปกรณ์)</div>
                            <ComputerAndEquipmentRequisition />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">IT Document (เอกสารฝ่าย it)</p>
                            <div className="text-center text-2xl">03_requestSoftwareInstallation(ขอติดตั้งSoftware)</div>
                            <RequestSoftwareInstallation />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">IT Document (เอกสารฝ่าย it)</p>
                            <div className="text-center text-2xl">04_pickupEquipmen (เบิกวัตถุดิบ)</div>
                            <PickUpEquipmen />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">IT Document (เอกสารฝ่าย it)</p>
                            <div className="text-center text-2xl">05_internalRecords (เอกสารบันทึกภายใน)</div>
                            <InternalRecords />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">IT Document (เอกสารฝ่าย it)</p>
                            <div className="text-center text-2xl">06_transferDocuments (เอกสารส่งมอบ)</div>
                            <TransferDocuments />
                        </div>
                    </div>
                    {/* _________________________________________________________________________ */}
                    {/* NPI Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">NPI Document (เอกสารฝ่าย npi)</p>
                            <div className="text-center text-2xl">01_registrationOfProductNumber (เอกสารขอขึ้นทะเบียน Product Number)</div>
                            <RegistrationOfProductNumber />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">NPI Document (เอกสารฝ่าย npi)</p>
                            <div className="text-center text-2xl">02_productionInternalMemo (เอกสาร Production Internal Memo)</div>
                            <ProductionInternalMemo />
                        </div>
                    </div>
                    {/* _________________________________________________________________________ */}
                    {/* Purchase Document */}
                    <div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Purchase Document (เอกสารฝ่ายจัดซื้อ)</p>
                            <div className="text-center text-2xl">01_sellerRegistration (เอกสารขอขึ้นทะเบียนผู้ขาย)</div>
                            <SellerRegistration />
                        </div>
                        <div className="py-6">
                            <p className="text-center text-4xl font-bold">Purchase Document (เอกสารฝ่ายจัดซื้อ)</p>
                            <div className="text-center text-2xl">02_budgetCheckPurchaseRequest (เอกสารขอซื้อเช็ค(Ax365))</div>
                            <BudgetCheckPurchaseRequest />
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(AllFormViews);
