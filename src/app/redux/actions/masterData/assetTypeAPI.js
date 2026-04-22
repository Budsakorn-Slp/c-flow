import { CALL_API } from 'Middlewares'
import {
    CORE_LOAD_ALL_ASSET_TYPE_REQUEST,
    CORE_LOAD_ALL_ASSET_TYPE_SUCCESS,
    CORE_LOAD_ALL_ASSET_TYPE_FAILURE,
    CORE_LOAD_ASSET_TYPE_BY_ID_REQUEST,
    CORE_LOAD_ASSET_TYPE_BY_ID_SUCCESS,
    CORE_LOAD_ASSET_TYPE_BY_ID_FAILURE,
    CORE_CREATE_ASSET_TYPE_REQUEST,
    CORE_CREATE_ASSET_TYPE_SUCCESS,
    CORE_CREATE_ASSET_TYPE_FAILURE,
    CORE_UPDATE_ASSET_TYPE_REQUEST,
    CORE_UPDATE_ASSET_TYPE_SUCCESS,
    CORE_UPDATE_ASSET_TYPE_FAILURE,
    CORE_DELETE_ASSET_TYPE_REQUEST,
    CORE_DELETE_ASSET_TYPE_SUCCESS,
    CORE_DELETE_ASSET_TYPE_FAILURE,
    CORE_LOAD_ASSET_BY_TEAM_ID_REQUEST,
    CORE_LOAD_ASSET_BY_TEAM_ID_SUCCESS,
    CORE_LOAD_ASSET_BY_TEAM_ID_FAILURE,
    CORE_LOAD_ASSET_BY_ID_REQUEST,
    CORE_LOAD_ASSET_BY_ID_SUCCESS,
    CORE_LOAD_ASSET_BY_ID_FAILURE,
    CORE_UPSERT_ASSET_REQUEST,
    CORE_UPSERT_ASSET_SUCCESS,
    CORE_UPSERT_ASSET_FAILURE,
    CORE_DELETE_ASSET_REQUEST,
    CORE_DELETE_ASSET_SUCCESS,
    CORE_DELETE_ASSET_FAILURE,
    CORE_UPDATE_INFO_ASSET_REQUEST,
    CORE_UPDATE_INFO_ASSET_SUCCESS,
    CORE_UPDATE_INFO_ASSET_FAILURE
} from '../../types'

import { CORE_API_ENDPOINT } from 'Lib'

export const loadAllAssetType = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/assettype`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_LOAD_ALL_ASSET_TYPE_REQUEST,
                {
                    type: CORE_LOAD_ALL_ASSET_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_LOAD_ALL_ASSET_TYPE_FAILURE
            ]
        }
    }
}

export const loadAssetTypeById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/assettype/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_LOAD_ASSET_TYPE_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_ASSET_TYPE_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_LOAD_ASSET_TYPE_BY_ID_FAILURE
            ]
        }
    }
}

export const createAssetType = (body, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/assettype`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_ASSET_TYPE_REQUEST,
                {
                    type: CORE_CREATE_ASSET_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_CREATE_ASSET_TYPE_FAILURE
            ]
        }
    }
}

export const updateAssetType = (id, body, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/assettype/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_ASSET_TYPE_REQUEST,
                {
                    type: CORE_UPDATE_ASSET_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_UPDATE_ASSET_TYPE_FAILURE
            ]
        }
    }
}

export const deleteAssetType = (id, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/assettype/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DELETE_ASSET_TYPE_REQUEST,
                {
                    type: CORE_DELETE_ASSET_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_DELETE_ASSET_TYPE_FAILURE
            ]
        }
    }
}

// Asset API

// {{serverComHub}}/asset?ownerTeamId=648a89397ebd9209f85a2466

export const loadAllAsset = (params, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: params ? `${CORE_API_ENDPOINT}/asset?${params}` : `${CORE_API_ENDPOINT}/asset`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_LOAD_ASSET_BY_TEAM_ID_REQUEST,
                {
                    type: CORE_LOAD_ASSET_BY_TEAM_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_LOAD_ASSET_BY_TEAM_ID_FAILURE
            ]
        }
    }
}


export const loadAssetById = (id, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/asset/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_LOAD_ASSET_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_ASSET_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_LOAD_ASSET_BY_ID_FAILURE
            ]
        }
    }
}

export const upsertAsset = (body, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/asset`,
            // endpoint: `${CORE_API_ENDPOINT}/admin/asset?ownerTeamId=${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPSERT_ASSET_REQUEST,
                {
                    type: CORE_UPSERT_ASSET_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_UPSERT_ASSET_FAILURE
            ]
        }
    }
}

export const updateInfoAsset = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/asset`,
            // endpoint: `${CORE_API_ENDPOINT}/admin/asset?ownerTeamId=${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_INFO_ASSET_REQUEST,
                {
                    type: CORE_UPDATE_INFO_ASSET_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_UPDATE_INFO_ASSET_FAILURE
            ]
        }
    }
}

export const deleteAsset = (id, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/asset/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DELETE_ASSET_REQUEST,
                {
                    type: CORE_DELETE_ASSET_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_DELETE_ASSET_FAILURE
            ]
        }
    }
}
