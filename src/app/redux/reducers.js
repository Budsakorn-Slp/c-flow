import { combineReducers } from 'redux'
import { reducer as formReducer } from 'redux-form'
// import { reducer as notificationsReducer } from 'reapop'

import reducerAuth from './reducers/reducerAuth'
import reducerCallAPI from './reducers/reducerCallAPI'
import userReducer from './reducers/user'
import domain from './reducers/domain'
import social from './reducers/social'
import menu from './reducers/menu'
import document from './reducers/document'
import job from './reducers/job'
import outSiteType from './reducers/masterData/outSiteType'
import financeWithdrawType from './reducers/masterData/financeWithdrawType'
import financeCustomerEntertainType from './reducers/masterData/financeCustomerEntertainType'
import approveFlowDocument from './reducers/masterData/approveFlowDocument'
import documentMaster from './reducers/masterData/documentMaster'
import assetTypeReducer from './reducers/masterData/assetType'
import assetReducer from './reducers/masterData/asset'
import masterDocument from './reducers/documentMasterData'
import companyBranchReducer from './reducers/masterData/companyBranch'
import purposeReducer from './reducers/masterData/purpose'
import deliveryModeReducer from './reducers/masterData/deliveryMode'
import deliveryTermReducer from './reducers/masterData/deliveryTerm'
import customerGroupReducer from './reducers/masterData/customerGroup'
import paymentTermReducer from './reducers/masterData/paymentTerm'
import countryReducer from './reducers/masterData/country'
import currencyReducer from './reducers/masterData/currency'
import vendorReducer from './reducers/masterData/vendor'
import menuReducer from './reducers/masterData/menu'
import menuTypeReducer from './reducers/masterData/menuType'
import purchasePersonOptionReducer from './reducers/masterData/purchasePersonOption'
import integrationReducer from './reducers/masterData/integration'
import projectsReducer from './reducers/masterData/projects'
import teamReducer from './reducers/team'
import projectMemberRole from './reducers/masterData/projectMemberRole';
import projectStrategicObj from './reducers/masterData/projectStrategicObj';


export default combineReducers({
    form: formReducer,
    // notifications: notificationsReducer(),
    authen: reducerAuth.authen,
    allUser: userReducer.allUser,
    userMenu: userReducer.userMenu,
    masterPageData: menu.masterPageData,
    jobs: job.jobs,
    job: job.job,
    user: userReducer.user,
    teams: userReducer.teams,
    team: userReducer.team,
    userInTeam: userReducer.userInTeam,
    documents: document.documents,
    projectOption: document.projectOption,
    purchasePersonOption: document.purchasePersonOption,
    customerEntertainOption: document.customerEntertainOption,
    transpotTypeOption: document.transpotTypeOption,
    oilTypeOption: document.oilTypeOption,
    projectList: document.projectList,
    documentList: document.documentList,
    myApproveProjectList: document.projectMyApproveList,
    projectMyDelegateList: document.projectMyDelegateList,
    projectMyViewerList: document.projectMyViewerList,
    detailDocumentByType: document.detailDocumentByType,
    detailDocumentByTypeFinance: document.detailDocumentByTypeFinance,
    documentByID: document.documentByID,
    assetsIT: document.assetsIT,
    myDocumentList: document.myDocumentList,
    assets: document.assets,
    assetType: document.assetType,
    allSocial: social.socials,
    allSocialAdmin: social.adminSocials,
    socialByID: social.socialByID,
    allmenu: menu.manus,
    allOtherLink: menu.otherLink,
    defaultMenu: menu.defualtMenu,
    callAPI: reducerCallAPI.reducerCallAPI,
    errorList: reducerCallAPI.errorList, //Error list from API
    isLoading: reducerCallAPI.isLoading,

    allDomain: domain.allDomain,
    domainById: domain.domainById,

    hrLeaveOutSiteTypes: outSiteType.outSiteTypes,
    hrLeaveOutSiteType: outSiteType.outSiteType,
    financeWithdrawTypes: financeWithdrawType.financeWithdrawTypes,
    financeWithdrawType: financeWithdrawType.financeWithdrawType,
    financeCustomerEntertainTypes: financeCustomerEntertainType.financeCustomerEntertainTypes,
    financeCustomerEntertainType: financeCustomerEntertainType.financeCustomerEntertainType,
    approveFlows: approveFlowDocument.approveFlows,
    approveFlow: approveFlowDocument.approveFlow,
    allDocumentCode: documentMaster.allDocumentCode,
    assetTypes: assetTypeReducer.assetTypes,
    masterAssetType: assetTypeReducer.masterAssetType,
    assetMasters: assetReducer.assetMasters,
    deliveryMode: masterDocument.deliveryMode,
    deliveryTerm: masterDocument.deliveryTerm,
    customerGroup: masterDocument.customerGroup,
    paymentTerm: masterDocument.paymentTerm,
    country: masterDocument.country,
    currency: masterDocument.currency,
    assetMaster: assetReducer.assetMaster,
    companyBranchs: companyBranchReducer.companyBranchs,
    companyBranch: companyBranchReducer.companyBranch,
    purposes: purposeReducer.purposes,
    purpose: purposeReducer.purpose,

    deliveryModes: deliveryModeReducer.deliveryModes,
    deliveryMasterMode: deliveryModeReducer.deliveryMasterMode,
    deliveryTerms: deliveryTermReducer.deliveryTerms,
    deliveryMasterTerm: deliveryTermReducer.deliveryMasterTerm,
    customerGroups: customerGroupReducer.customerGroups,
    masterCustomerGroup: customerGroupReducer.masterCustomerGroup,
    paymentTerms: paymentTermReducer.paymentTerms,
    masterPaymentTerm: paymentTermReducer.masterPaymentTerm,
    countrys: countryReducer.countrys,
    masterCountry: countryReducer.masterCountry,
    currencys: currencyReducer.currencys,
    masterCurrency: currencyReducer.masterCurrency,
    vender: vendorReducer.vender,
    venders: vendorReducer.venders,
    menu: menuReducer.menu,
    menus: menuReducer.menus,
    otherLink: menuReducer.otherLink,
    menuType: menuTypeReducer.menuType,
    menuTypes: menuTypeReducer.menuTypes,
    purchasePerson: purchasePersonOptionReducer.purchasePerson,
    purchasePersons: purchasePersonOptionReducer.purchasePersons,
    integration: integrationReducer.integration,
    projects: projectsReducer.projects,
    project: projectsReducer.project,
    projectMemberRole: projectsReducer.projectMemberRole,
    projectStrategic: projectsReducer.projectStrategic,
    canActionsPaymentTerms: paymentTermReducer.canActionsPaymentTerms,
    canActionsUser: userReducer.canActionsUser,
    teamAnnounce: teamReducer.teamAnnounce,
    projectMemberRoleList: projectMemberRole.projectMemberRoles,
    projectMemberRoleItem: projectMemberRole.projectMemberRole,
    projectStrategicObjList: projectStrategicObj.projectStrategicObjs,
    projectStrategicObjItem: projectStrategicObj.projectStrategicObj,
    canActionsCustomerGroups: customerGroupReducer.canActionsCustomerGroups,
    canActionCountrys: countryReducer.canActionCountrys,
    canActionsCurrencys: currencyReducer.canActionsCurrencys,
    canActionDeliveryTerms: deliveryTermReducer.canActionDeliveryTerms,
    canActionDeliveryModes: deliveryModeReducer.canActionDeliveryModes,
   
   

})

