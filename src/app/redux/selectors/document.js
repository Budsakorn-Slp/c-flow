import { getDataArea } from '../../../lib'
import { REQUEST_STATE } from '../types'
import { checkArrayAlready } from '../../constant'

export function getDocuments(state) {
    let documents = state.documents
    return documents
}
export function getDocumentList(state) {
    let documents = state.documentList
    return documents
}
export function getProjectList(state) {
    let documents = state.projectList
    return documents
}
export function getMyApproveProjectList(state) {
    let documents = state.myApproveProjectList
    return documents
}
export function getMyDelegateList(state) {
    let documents = state.projectMyDelegateList
    return documents
}
export function getMyDocumentList(state) {
    let documents = state.myDocumentList
    return documents
}
export function getDocumentById(state) {
    // console.log("documentByID",state)
    let document = state.documentByID
    return document
}
export function getSubDetailDocumentByTypeFinance(state) {
    let document = state.detailDocumentByTypeFinance
    return document
}
export function getSubDetailDocumentByType(state) {
    let document = state.detailDocumentByType
    return document
}
export function getAssets(state) {
    return state.assets
}
export function getAssetType(state) {
    return state.assetType
}
export function getPurchasePersonOption(state) {
    return state.purchasePersonOption
}
export function getCustomerEntertainOption(state) {
    return state.customerEntertainOption
}
export function getTranspotTypeOption(state) {
    return state.transpotTypeOption
}
export function getOilTypeOption(state) {
    return state.oilTypeOption
}
export function getProjectOption(state) {
    return state.projectOption
}
export function getMyViewerList(state) {
    return state.projectMyViewerList
}
export function getAssetsIT(state) {
    let area = getDataArea()
    let dataUpdate = {}
    if (state.assetsIT !== REQUEST_STATE && area) {
        let data = state.assetsIT
        let ad = []
        let hw = []
        let sw = []
        if (checkArrayAlready(data.adAssets)) {
            ad = data.adAssets.filter((val) => val.dataArea.toLowerCase() === area.toLowerCase())
        }
        if (checkArrayAlready(data.hwAssets)) {
            hw = data.hwAssets.filter((val) => val.dataArea.toLowerCase() === area.toLowerCase())
        }
        if (checkArrayAlready(data.swAssets)) {
            sw = data.swAssets.filter((val) => val.dataArea.toLowerCase() === area.toLowerCase())
        }
        dataUpdate = {
            adAssets: ad,
            hwAssets: hw,
            swAssets: sw
        }
    } else {
        dataUpdate = {}
    }
    return dataUpdate
}
