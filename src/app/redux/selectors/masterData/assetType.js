export function getAssetMasters(state) {
    try {
        return state.assetMasters
    } catch (error) {
        return []
    }
}

export function getAssetMaster(state) {
    try {
        return state.assetMaster
    } catch (error) {
        return {}
    }
}

export function getAssetTypes(state) {
    try {
        return state.assetTypes
    } catch (error) {
        return []
    }
}

export function getAssetType(state) {
    try {
        return state.masterAssetType
    } catch (error) {
        return {}
    }
}
