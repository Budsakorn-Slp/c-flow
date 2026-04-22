import React from 'react'
import { Switch } from 'react-router-dom'
import LoadableRoute from '../components/features/share/loadable/loadableRoute'
import { PrivateRoute, PublicRoute } from './routePermission'
import layoutBlank from '../components/layout/controllers/layoutBlank'

//Layout
const LayoutWithMenu = LoadableRoute({
    loader: () => import('../components/layout/controllers/layoutWithMenu')
})
const LayoutLogin = LoadableRoute({
    loader: () => import('../components/layout/controllers/LayoutLogin')
})

//Features
//Auth
const NotFoundController = LoadableRoute({
    loader: () => import('../components/features/auth/controllers/NotFoundController')
})
const UnAuthenController = LoadableRoute({
    loader: () => import('../components/features/auth/controllers/UnAuthenController')
})

// Home

const HomeController = LoadableRoute({
    loader: () => import('../components/features/home/controllers/homeController')
})
const ProfileController = LoadableRoute({
    loader: () => import('../components/features/profile/controllers/profileController')
})
const TeamController = LoadableRoute({
    loader: () => import('../components/features/team/controllers/teamController')
})
const PreviewController = LoadableRoute({
    loader: () => import('../components/features/preview/controllers/previewController')
})
const OtherLinkRedirectController = LoadableRoute({
    loader: () => import('../components/features/otherLinkRedirect/controllers/otherLinkRedirectController')
})
const TestController = LoadableRoute({
    loader: () => import('../components/features/testForm/controllers/testController')
})
// const Social = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/social/controllers/socialController')
// });
// const ViewSocialController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/social/controllers/viewSocialController')
// });
// const UpdateSocialController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/social/controllers/updateSocialController')
// });
// const CreateSocialController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/social/controllers/createSocialController')
// });
//////USER??????????
const ViewUserController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/user/controllers/viewsUserController')
})
const UpdateUserController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/user/controllers/updateUserController')
})
const UpdateEndWokringUserController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/user/controllers/updateEndWokringUserController')
})
/////////////TEAM?\\\

const AdminTeamController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/team/controller/teamController')
})
const CreateTeamController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/team/controller/createTeamController')
})
const UpdateTeamController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/team/controller/updateTeamController')
})
const UpdateLogoBannerTeamController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/team/controller/updateLogoBannerTeamController')
})
const ViewTeamController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/team/controller/viewTeamController')
})

const LoginManageDomainController = LoadableRoute({
    loader: () => import('../components/features/login/controllers/loginBackendController')
})
const ForgotPasswordController = LoadableRoute({
    loader: () => import('../components/features/forgotPassword/controllers/forgotPasswordController')
})
const CustomerController2 = LoadableRoute({
    loader: () => import('../components/features/manageCustomer/controllers/guideLine')
})
const FormPreviewController = LoadableRoute({
    loader: () => import('../components/features/formDocument/controllers/allFormController')
})
const AllCompController = LoadableRoute({
    loader: () => import('../components/features/componentsHub/controllers/allCompController')
})
// const MenuManageController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/menu/controllers/menuController.bak')
// });

const UserManageController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/user/controllers/userController')
})

const CreateUserManageController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/user/controllers/createUserController')
})

// const CreateMenuManageController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/menu/controllers/createMenuController')
// });
// const UpdateMenuController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/menu/controllers/updateMenuController')
// });
const UserInTeam = LoadableRoute({
    loader: () => import('../components/features/team/controllers/userInTeamController')
})

const DocumentsController = LoadableRoute({
    loader: () => import('../components/features/documents/controllers/documentsController')
})
const ProjectListController = LoadableRoute({
    loader: () => import('../components/features/projects/controllers/projectsController')
})
const DocumentTypeController = LoadableRoute({
    loader: () => import('../components/features/documents/controllers/documentTypeController')
})
const DocumentTypeDetailController = LoadableRoute({
    loader: () => import('../components/features/documents/controllers/documentTypeDetailController')
})

//Admin Settings
const AdminSettingController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/settings/controllers/adminSettingController')
})

// User
const UsersController = LoadableRoute({
    loader: () => import('../components/features/users/controllers/usersController')
})

//Leave Out Site
const LeaveOutSiteController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/leaveOutSite/controllers/leaveOutSiteController')
})

const CreateLeaveOutSiteController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/leaveOutSite/controllers/createLeaveOutSiteController')
})

const UpdateLeaveOutSiteController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/leaveOutSite/controllers/updateLeaveOutSiteController')
})

const ViewLeaveOutSiteController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/leaveOutSite/controllers/viewLeaveOutSiteController')
})

//Finance Withdraw Type
const FinanceWithdrawTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeWithdrawType/controllers/financeWithdrawTypeController')
})

const CreateFinanceWithdrawTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeWithdrawType/controllers/createFinanceWithdrawTypeController')
})

const UpdateFinanceWithdrawTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeWithdrawType/controllers/updateFinanceWithdrawTypeController')
})

const ViewFinanceWithdrawTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeWithdrawType/controllers/viewFinanceWithdrawTypeController')
})

//Finance Cutomer Entertain Type
const FinanceCustomerEntertainTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeCustomerEntertainType/controllers/financeCustomerEntertainTypeController')
})

const CreateFinanceCustomerEntertainTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeCustomerEntertainType/controllers/createFinanceCustomerEntertainTypeController')
})

const UpdateFinanceCustomerEntertainTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeCustomerEntertainType/controllers/updateFinanceCustomerEntertainTypeController')
})

const ViewFinanceCustomerEntertainTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeCustomerEntertainType/controllers/viewFinanceCustomerEntertainTypeController')
})

//Approval Document Flow
const ApprovalDocumentFlowController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/approvalDocumentFlow/controllers/approvalDocumentFlowController')
})

const CreateApprovalDocumentFlowController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/approvalDocumentFlow/controllers/createApprovalDocumentFlowController')
})

const UpdateApprovalDocumentFlowController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/approvalDocumentFlow/controllers/updateApprovalDocumentFlowController')
})

const ViewApprovalDocumentFlowController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/approvalDocumentFlow/controllers/viewApprovalDocumentFlowController')
})

const AssetTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/assetType/controllers/assetTypeController')
})

const CreateAssetTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/assetType/controllers/createAssetTypeController')
})

const UpdateAssetTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/assetType/controllers/updateAssetTypeController')
})

const ViewAssetTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/assetType/controllers/viewAssetTypeController')
})

const AssetController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/asset/controllers/assetController')
})

const UpdateAssetController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/asset/controllers/updateAssetController')
})

const UpdateInfoAssetController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/asset/controllers/updateInfoAssetController')
})

const ViewUserAssetController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/asset/controllers/viewUserAssetController')
})

const CompanyBranchController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/companyBranch/controllers/companyBranchController')
})

const CreateCompanyBranchController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/companyBranch/controllers/createCompanyBranchController')
})

const UpdateCompanyBranchController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/companyBranch/controllers/updateCompanyBranchController')
})

const UpdateOkrCompanyBranchController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/companyBranch/controllers/updateOkrCompanyBranchController')
})

const ViewCompanyBranchController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/companyBranch/controllers/viewCompanyBranchController')
})

const PurposeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purpose/controllers/purposeController')
})

const CreatePurposeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purpose/controllers/createPurposeController')
})

const UpdatePurposeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purpose/controllers/updatePurposeController')
})

const ViewPurposeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purpose/controllers/viewPurposeController')
})

//deliveryMode
const DeliveryModeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryMode/controllers/deliveryModeController')
})

const CreateDeliveryModeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryMode/controllers/createDeliveryModeController')
})

const UpdateDeliveryModeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryMode/controllers/updateDeliveryModeController')
})

const ViewDeliveryModeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryMode/controllers/viewDeliveryModeController')
})

//deliveryTerm
const DeliveryTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryTerm/controllers/deliveryTermController')
})

const CreateDeliveryTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryTerm/controllers/createDeliveryTermController')
})

const UpdateDeliveryTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryTerm/controllers/updateDeliveryTermController')
})

const ViewDeliveryTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/deliveryTerm/controllers/viewDeliveryTermController')
})

//customerGroup
const CustomerGroupController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/customerGroup/controllers/customerGroupController')
})

const CreateCustomerGroupController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/customerGroup/controllers/createCustomerGroupController')
})

const UpdateCustomerGroupController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/customerGroup/controllers/updateCustomerGroupController')
})

const ViewCustomerGroupController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/customerGroup/controllers/viewCustomerGroupController')
})

//paymentTerm
const PaymentTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/paymentTerm/controllers/paymentTermController')
})

const CreatePaymentTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/paymentTerm/controllers/createPaymentTermController')
})

const UpdatePaymentTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/paymentTerm/controllers/updatePaymentTermController')
})

const ViewPaymentTermController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/paymentTerm/controllers/viewPaymentTermController')
})

//country
const CountryController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/country/controllers/countryController')
})

const CreateCountryController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/country/controllers/createCountryController')
})

const UpdateCountryController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/country/controllers/updateCountryController')
})

const ViewCountryController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/country/controllers/viewCountryController')
})

//currency
const CurrencyController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/currency/controllers/currencyController')
})

const CreateCurrencyController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/currency/controllers/createCurrencyController')
})

const UpdateCurrencyController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/currency/controllers/updateCurrencyController')
})

const ViewCurrencyController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/currency/controllers/viewCurrencyController')
})

// Menu
const MenuController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menu/controllers/menuController')
})

const CreateMenuController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menu/controllers/createMenuController')
})

const UpdateMenuController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menu/controllers/updateMenuController')
})

const ViewMenuController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menu/controllers/viewMenuController')
})

// Menu
const MenuTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menuType/controllers/menuTypeController')
})

const CreateMenuTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menuType/controllers/createMenuTypeController')
})

const UpdateMenuTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menuType/controllers/updateMenuTypeController')
})

const ViewMenuTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/menuType/controllers/viewMenuTypeController')
})

// financeTransportType
const FinanceTransportTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeTransportType/controllers/financeTransportTypeController')
})

const CreateFinanceTransportTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeTransportType/controllers/createFinanceTransportTypeController')
})

const UpdateFinanceTransportTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeTransportType/controllers/updateFinanceTransportTypeController')
})

const ViewFinanceTransportTypeController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/financeTransportType/controllers/viewFinanceTransportTypeController')
})

// vendor
// const VendorController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/vendor/controllers/vendorController')
// });

// const CreateVendorController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/vendor/controllers/createVendorController')
// });

// const UpdateVendorController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/vendor/controllers/updateVendorController')
// });

// const ViewVendorController = LoadableRoute({
//     loader: () => import('../components/features/settingAdmin/vendor/controllers/viewVendorController')
// });

// purchasePersonOption
const PurchasePersonOptionController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purchasePersonOption/controllers/purchasePersonOptionController')
})

const CreatePurchasePersonOptionController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purchasePersonOption/controllers/createPurchasePersonOptionController')
})

const UpdatePurchasePersonOptionController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purchasePersonOption/controllers/updatePurchasePersonOptionController')
})

const ViewPurchasePersonOptionController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/purchasePersonOption/controllers/viewPurchasePersonOptionController')
})

//  Job
const JobController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/job/controllers/jobController')
})
const CreateJobController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/job/controllers/createJobController')
})
const UpdateJobController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/job/controllers/updateJobController')
})
const ViewJobController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/job/controllers/viewJobController')
})

//  Job
const SocialController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/social/controllers/socialController')
})
const CreateSocialController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/social/controllers/createSocialController')
})
const UpdateSocialController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/social/controllers/updateSocialController')
})
const ViewSocialController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/social/controllers/viewSocialController')
})

// Integration
const IntegrationController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/integration/controllers/integrationController')
})

//projects ---------------------------------
const ProjectsController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/projects/controllers/projectsController')
});

const CreateProjectsController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/projects/controllers/createProjectsController')
});

const UpdateProjectsController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/projects/controllers/updateProjectsController')
});

const ViewProjectsController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/projects/controllers/viewProjectsController')
});
const ProjectDocumentController = LoadableRoute({
    loader: () => import('../components/features/projects/controllers/projectControlController')
});
const AnnounceDocumentController = LoadableRoute({
    loader: () => import('../components/features/announcement/controllers/announcementControlController')
});

//ProjectsMemberRole

const ProjectMemberRoleController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectMemberRole/controllers/ProjectMemberRoleController')
});
const CreateProjectMemberRoleController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectMemberRole/controllers/createProjectMemberRoleController')
});

const UpdateProjectMemberRoleController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectMemberRole/controllers/updateProjectMemberRoleController')
});

const ViewProjectMemberRoleController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectMemberRole/controllers/viewProjectMemberRoleController')
});

//ProjectStrategicObj

const ProjectStrategicObjController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectStrategicObj/controllers/projectStrategicObjController')
});
const CreateProjectStrategicObjController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectStrategicObj/controllers/createProjectStrategicObjController')
});

const UpdateProjectStrategicObjController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectStrategicObj/controllers/updateProjectStrategicObjController')
});

const ViewProjectStrategicObjController = LoadableRoute({
    loader: () => import('../components/features/settingAdmin/project/projectStrategicObj/controllers/viewProjectStrategicObjController')
});

export default () => (
    <Switch>
        {/* Level Form It */}
        <PrivateRoute path="/adminSetting/social/update/:id" component={UpdateSocialController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/social/view/:id" component={ViewSocialController} layout={LayoutWithMenu} />

        {/* Level Form It */}

        <PrivateRoute path="/adminSetting/team/updateLogoBanner/:id" component={UpdateLogoBannerTeamController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/team/update/:id" component={UpdateTeamController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/team/view/:id" component={ViewTeamController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/user/updateEndWorking/:id" component={UpdateEndWokringUserController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/user/update/:id" component={UpdateUserController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/user/view/:id" component={ViewUserController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menu/update/:id" component={UpdateMenuController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menu/view/:id" component={ViewMenuController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menuType/update/:id" component={UpdateMenuTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menuType/view/:id" component={ViewMenuTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/job/update/:id" component={UpdateJobController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/job/view/:id" component={ViewJobController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/leaveOutSite/update/:id" component={UpdateLeaveOutSiteController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/leaveOutSite/view/:id" component={ViewLeaveOutSiteController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeWithdrawType/update/:id" component={UpdateFinanceWithdrawTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeWithdrawType/view/:id" component={ViewFinanceWithdrawTypeController} layout={LayoutWithMenu} />
        <PrivateRoute
            path="/adminSetting/financeCustomerEntertainType/update/:id"
            component={UpdateFinanceCustomerEntertainTypeController}
            layout={LayoutWithMenu}
        />
        <PrivateRoute
            path="/adminSetting/financeCustomerEntertainType/view/:id"
            component={ViewFinanceCustomerEntertainTypeController}
            layout={LayoutWithMenu}
        />
        <PrivateRoute path="/adminSetting/approvalDocumentFlow/update/:id" component={UpdateApprovalDocumentFlowController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/approvalDocumentFlow/view/:id" component={ViewApprovalDocumentFlowController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/assetType/update/:id" component={UpdateAssetTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/assetType/view/:id" component={ViewAssetTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/asset/updateInfo/:id" component={UpdateInfoAssetController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/asset/viewUser/:id" component={ViewUserAssetController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/companyBranch/okr/:id" component={UpdateOkrCompanyBranchController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/companyBranch/update/:id" component={UpdateCompanyBranchController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/companyBranch/view/:id" component={ViewCompanyBranchController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/purpose/update/:id" component={UpdatePurposeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/purpose/view/:id" component={ViewPurposeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryMode/update/:id" component={UpdateDeliveryModeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryMode/view/:id" component={ViewDeliveryModeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryTerm/update/:id" component={UpdateDeliveryTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryTerm/view/:id" component={ViewDeliveryTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/customerGroup/update/:id" component={UpdateCustomerGroupController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/customerGroup/view/:id" component={ViewCustomerGroupController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/paymentTerm/update/:id" component={UpdatePaymentTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/paymentTerm/view/:id" component={ViewPaymentTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/country/update/:id" component={UpdateCountryController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/country/view/:id" component={ViewCountryController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/currency/update/:id" component={UpdateCurrencyController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/currency/view/:id" component={ViewCurrencyController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeTransportType/update/:id" component={UpdateFinanceTransportTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeTransportType/view/:id" component={ViewFinanceTransportTypeController} layout={LayoutWithMenu} />
        {/* <PrivateRoute path="/adminSetting/vender/update/:id" component={UpdateVendorController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/vender/view/:id" component={ViewVendorController} layout={LayoutWithMenu} /> */}
        <PrivateRoute path="/adminSetting/purchasePersonOption/update/:id" component={UpdatePurchasePersonOptionController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/purchasePersonOption/view/:id" component={ViewPurchasePersonOptionController} layout={LayoutWithMenu} /> 
        <PrivateRoute path="/adminSetting/project/update/:id" component={UpdateProjectsController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/project/view/:id" component={ViewProjectsController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectMemberRole/update/:id" component={UpdateProjectMemberRoleController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectMemberRole/view/:id" component={ViewProjectMemberRoleController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectStrategicObj/update/:id" component={UpdateProjectStrategicObjController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectStrategicObj/view/:id" component={ViewProjectStrategicObjController} layout={LayoutWithMenu} />


        {/* ยังไม้ได้เปลี่ยนpathให้มีid */}
        <PrivateRoute path="/document/:code/create" component={DocumentTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/document/:code/:id" component={DocumentTypeDetailController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/social/create" component={CreateSocialController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/user/create" component={CreateUserManageController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menuType/create" component={CreateMenuTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menu/create" component={CreateMenuController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/team/create" component={CreateTeamController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/job/create" component={CreateJobController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/leaveOutSite/create" component={CreateLeaveOutSiteController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeWithdrawType/create" component={CreateFinanceWithdrawTypeController} layout={LayoutWithMenu} />
        <PrivateRoute
            path="/adminSetting/financeCustomerEntertainType/create"
            component={CreateFinanceCustomerEntertainTypeController}
            layout={LayoutWithMenu}
        />
        <PrivateRoute path="/adminSetting/approvalDocumentFlow/create" component={CreateApprovalDocumentFlowController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/assetType/create" component={CreateAssetTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/asset/update" component={UpdateAssetController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/companyBranch/create" component={CreateCompanyBranchController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/purpose/create" component={CreatePurposeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryMode/create" component={CreateDeliveryModeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryTerm/create" component={CreateDeliveryTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/customerGroup/create" component={CreateCustomerGroupController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/paymentTerm/create" component={CreatePaymentTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/country/create" component={CreateCountryController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/currency/create" component={CreateCurrencyController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeTransportType/create" component={CreateFinanceTransportTypeController} layout={LayoutWithMenu} />
        {/* <PrivateRoute path="/adminSetting/vender/create" component={CreateVendorController} layout={LayoutWithMenu} /> */}
        <PrivateRoute path="/adminSetting/purchasePersonOption/create" component={CreatePurchasePersonOptionController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projects/create" component={CreateProjectsController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectMemberRole/create" component={CreateProjectMemberRoleController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectStrategicObj/create" component={CreateProjectStrategicObjController} layout={LayoutWithMenu} />

        {/* ------ */}
        <PrivateRoute path="/adminSetting/menuType" component={MenuTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/menu" component={MenuController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/social" component={SocialController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/user" component={UserManageController} layout={LayoutWithMenu} />
        <PrivateRoute path="/team/:id" component={UserInTeam} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/team" component={AdminTeamController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/job" component={JobController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/leaveOutSite" component={LeaveOutSiteController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeWithdrawType" component={FinanceWithdrawTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeCustomerEntertainType" component={FinanceCustomerEntertainTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/approvalDocumentFlow" component={ApprovalDocumentFlowController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/assetType" component={AssetTypeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/asset" component={AssetController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/companyBranch" component={CompanyBranchController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/purpose" component={PurposeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryMode" component={DeliveryModeController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/deliveryTerm" component={DeliveryTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/customerGroup" component={CustomerGroupController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/paymentTerm" component={PaymentTermController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/country" component={CountryController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/currency" component={CurrencyController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/financeTransportType" component={FinanceTransportTypeController} layout={LayoutWithMenu} />
        {/* <PrivateRoute path="/adminSetting/vender" component={VendorController} layout={LayoutWithMenu} /> */}
        <PrivateRoute path="/adminSetting/purchasePersonOption" component={PurchasePersonOptionController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/integration" component={IntegrationController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projects" component={ProjectsController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectMemberRole" component={ProjectMemberRoleController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting/projectStrategicObj" component={ProjectStrategicObjController} layout={LayoutWithMenu} />
        <PrivateRoute path="/project/create" component={ProjectDocumentController} layout={LayoutWithMenu} />
        <PrivateRoute path="/project/:id" component={ProjectDocumentController} layout={LayoutWithMenu} />
        <PrivateRoute path="/announcement/:id" component={AnnounceDocumentController} layout={LayoutWithMenu} />
        
        <PrivateRoute path="/users" component={UsersController} layout={LayoutWithMenu} />
        <PrivateRoute path="/adminSetting" component={AdminSettingController} layout={LayoutWithMenu} />
        <PrivateRoute path="/team" component={TeamController} layout={LayoutWithMenu} />
        <PrivateRoute path="/previewFile" component={PreviewController}  layout={layoutBlank}/>
        <PrivateRoute path="/otherLinkRedirect" component={OtherLinkRedirectController} layout={LayoutWithMenu} />
        <PublicRoute path="/form" component={TestController} layout={LayoutWithMenu} />
        <PrivateRoute path="/documents" component={DocumentsController} layout={LayoutWithMenu} />
        <PrivateRoute path="/projects" component={ProjectListController} layout={LayoutWithMenu} />

        {/* <PrivateRoute path="/domain/create" component={DomainCreateController} layout={LayoutWithMenu} /> */}
        <PublicRoute path="/guideline" component={CustomerController2} layout={LayoutWithMenu} />
        <PublicRoute path="/formhub" component={FormPreviewController} />
        <PublicRoute path="/componentshub" component={AllCompController} />
        <PublicRoute path="/form" component={TestController} layout={LayoutWithMenu} />

        <PrivateRoute path="/profile" component={ProfileController} layout={LayoutWithMenu} />
        <PrivateRoute path="/home" component={HomeController} layout={LayoutWithMenu} />
        <PublicRoute path="/login" component={LoginManageDomainController} layout={LayoutLogin} />
        <PublicRoute path="/forgotPassword" component={ForgotPasswordController} layout={LayoutLogin} />
        <PublicRoute path="/unauthen" component={UnAuthenController} layout={LayoutLogin} />
        <PublicRoute component={NotFoundController} />
        <PublicRoute path="/" component={HomeController} layout={LayoutWithMenu} />
    </Switch>
)
