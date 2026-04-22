import { CALL_API } from 'Middlewares'
import {
    CORE_GET_DOC_APPROVAL_BY_ID_REQUEST,
    CORE_GET_DOC_APPROVAL_BY_ID_SUCCESS,
    CORE_GET_DOC_APPROVAL_BY_ID_FAILURE,
    CORE_GET_DOC_APPROVAL_BY_CODE_REQUEST,
    CORE_GET_DOC_APPROVAL_BY_CODE_SUCCESS,
    CORE_GET_DOC_APPROVAL_BY_CODE_FAILURE,
    CORE_CREATE_DOCUMENT_REQUEST,
    CORE_CREATE_DOCUMENT_SUCCESS,
    CORE_CREATE_DOCUMENT_FAILURE,
    CORE_UPDATE_DOCUMENT_REQUEST,
    CORE_UPDATE_DOCUMENT_SUCCESS,
    CORE_UPDATE_DOCUMENT_FAILURE,
    CORE_COMMENT_DOCUMENT_REQUEST,
    CORE_COMMENT_DOCUMENT_SUCCESS,
    CORE_COMMENT_DOCUMENT_FAILURE,
    CORE_SUBMIT_DOCUMENT_REQUEST,
    CORE_SUBMIT_DOCUMENT_SUCCESS,
    CORE_SUBMIT_DOCUMENT_FAILURE,
    CORE_CANCEL_DOCUMENT_REQUEST,
    CORE_CANCEL_DOCUMENT_SUCCESS,
    CORE_CANCEL_DOCUMENT_FAILURE,
    CORE_APPROVE_DOCUMENT_REQUEST,
    CORE_APPROVE_DOCUMENT_SUCCESS,
    CORE_APPROVE_DOCUMENT_FAILURE,
    CORE_GET_DOC_MEMO_REQUEST,
    CORE_GET_DOC_MEMO_SUCCESS,
    CORE_GET_DOC_MEMO_FAILURE,
    CORE_GET_DOC_DOCUMENTS_REQUEST,
    CORE_GET_DOC_DOCUMENTS_SUCCESS,
    CORE_GET_DOC_DOCUMENTS_FAILURE,
    CORE_GET_DOC_DOCUMENTS_MY_APPROVE_REQUEST,
    CORE_GET_DOC_DOCUMENTS_MY_APPROVE_SUCCESS,
    CORE_GET_DOC_DOCUMENTS_MY_APPROVE_FAILURE,
    CORE_GET_DOC_BY_ID_REQUEST,
    CORE_GET_DOC_BY_ID_SUCCESS,
    CORE_GET_DOC_BY_ID_FAILURE,
    CORE_QUESTION_DOCUMENT_REQUEST,
    CORE_QUESTION_DOCUMENT_SUCCESS,
    CORE_QUESTION_DOCUMENT_FAILURE,
    CORE_REJECT_DOCUMENT_REQUEST,
    CORE_REJECT_DOCUMENT_SUCCESS,
    CORE_REJECT_DOCUMENT_FAILURE,
    CORE_GET_DOC_TYPE_BY_CODE_REQUEST,
    CORE_GET_DOC_TYPE_BY_CODE_SUCCESS,
    CORE_GET_DOC_TYPE_BY_CODE_FAILURE,
    CORE_GET_DOC_TYPE_BY_FINANCE_REQUEST,
    CORE_GET_DOC_TYPE_BY_FINANCE_SUCCESS,
    CORE_GET_DOC_TYPE_BY_FINANCE_FAILURE,
    CORE_GET_ASSETS_REQUEST,
    CORE_GET_ASSETS_SUCCESS,
    CORE_GET_ASSETS_FAILURE,
    CORE_GET_ASSETS_TYPE_REQUEST,
    CORE_GET_ASSETS_TYPE_SUCCESS,
    CORE_GET_ASSETS_TYPE_FAILURE,
    CORE_GET_PC_OPTIONS_REQUEST,
    CORE_GET_PC_OPTIONS_SUCCESS,
    CORE_GET_PC_OPTIONS_FAILURE,
    CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_REQUEST,
    CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_SUCCESS,
    CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_FAILURE,
    CORE_GET_TRANSPOT_TYPE_REQUEST,
    CORE_GET_TRANSPOT_TYPE_SUCCESS,
    CORE_GET_TRANSPOT_TYPE_FAILURE,
    CORE_GET_OIL_TYPE_REQUEST,
    CORE_GET_OIL_TYPE_SUCCESS,
    CORE_GET_OIL_TYPE_FAILURE,
    CORE_UPLOAD_FILE_DOCUMENT_REQUEST,
    CORE_UPLOAD_FILE_DOCUMENT_SUCCESS,
    CORE_UPLOAD_FILE_DOCUMENT_FAILURE,
    CORE_DELETE_FILE_DOCUMENT_REQUEST,
    CORE_DELETE_FILE_DOCUMENT_SUCCESS,
    CORE_DELETE_FILE_DOCUMENT_FAILURE,
    CORE_GET_PROJECT_OPTIONS_REQUEST,
    CORE_GET_PROJECT_OPTIONS_SUCCESS,
    CORE_GET_PROJECT_OPTIONS_FAILURE,
    CORE_ADD_COMMENT_DOCUMENT_REQUEST,
    CORE_ADD_COMMENT_DOCUMENT_SUCCESS,
    CORE_ADD_COMMENT_DOCUMENT_FAILURE,
    CORE_ADD_VIEWER_DOCUMENT_REQUEST,
    CORE_ADD_VIEWER_DOCUMENT_SUCCESS,
    CORE_ADD_VIEWER_DOCUMENT_FAILURE,
    CORE_DELETE_VIEWER_DOCUMENT_REQUEST,
    CORE_DELETE_VIEWER_DOCUMENT_SUCCESS,
    CORE_DELETE_VIEWER_DOCUMENT_FAILURE,
    CORE_CREATE_PROJECT_DOCUMENT_REQUEST,
    CORE_CREATE_PROJECT_DOCUMENT_SUCCESS,
    CORE_CREATE_PROJECT_DOCUMENT_FAILURE,
    CORE_GET_PROJ_DOCUMENTS_REQUEST,
    CORE_GET_PROJ_DOCUMENTS_SUCCESS,
    CORE_GET_PROJ_DOCUMENTS_FAILURE,
    CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_REQUEST,
    CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_SUCCESS,
    CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_FAILURE,
    CORE_DOC_DELEGATE_USER_REQUEST,
    CORE_DOC_DELEGATE_USER_SUCCESS,
    CORE_DOC_DELEGATE_USER_FAILURE,
    CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_REQUEST,
    CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_SUCCESS,
    CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_FAILURE,
    CORE_GET_MY_VIEWER_REQUEST,
    CORE_GET_MY_VIEWER_SUCCESS,
    CORE_GET_MY_VIEWER_FAILURE,
    CORE_GET_ASSETS_IT_REQUEST,
    CORE_GET_ASSETS_IT_SUCCESS,
    CORE_GET_ASSETS_IT_FAILURE
} from '../types'
import { CORE_API_ENDPOINT } from 'Lib'
import { getDataArea } from '../../../lib'
const area = getDataArea()
export const loadDocuments = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/allDocument`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_DOCUMENTS_REQUEST,
                {
                    type: CORE_GET_DOC_DOCUMENTS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_DOCUMENTS_FAILURE
            ]
        }
    }
}
export const loadProjects = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/allProject`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_PROJ_DOCUMENTS_REQUEST,
                {
                    type: CORE_GET_PROJ_DOCUMENTS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_PROJ_DOCUMENTS_FAILURE
            ]
        }
    }
}
export const loadAssetsIT = (code, action) => {
    let result = null
    return {
        [CALL_API]: {
            // endpoint: `${CORE_API_ENDPOINT}/asset`,
            endpoint: `${CORE_API_ENDPOINT}/asset/it/allAssets`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ASSETS_IT_REQUEST,
                {
                    type: CORE_GET_ASSETS_IT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_ASSETS_IT_FAILURE
            ]
        }
    }
}
export const loadAssets = (code, action) => {
    let result = null
    return {
        [CALL_API]: {
            // endpoint: `${CORE_API_ENDPOINT}/asset`,
            endpoint: `${CORE_API_ENDPOINT}/asset?${code ? `code=${code}` : ''}${area ? `&dataArea=${area}` : ''}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ASSETS_REQUEST,
                {
                    type: CORE_GET_ASSETS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_ASSETS_FAILURE
            ]
        }
    }
}
export const loadAssetType = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/assettype`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ASSETS_TYPE_REQUEST,
                {
                    type: CORE_GET_ASSETS_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_ASSETS_TYPE_FAILURE
            ]
        }
    }
}
export const loadDocumentsMyApprove = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/allMyApproveDocument`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_DOCUMENTS_MY_APPROVE_REQUEST,
                {
                    type: CORE_GET_DOC_DOCUMENTS_MY_APPROVE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_DOCUMENTS_MY_APPROVE_FAILURE
            ]
        }
    }
}
export const loadDocumentsMyDelegate = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/allMyDelegateDocument`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_REQUEST,
                {
                    type: CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_FAILURE
            ]
        }
    }
}
export const loadProjectsMyApprove = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/allMyApproveProject`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_REQUEST,
                {
                    type: CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_FAILURE
            ]
        }
    }
}
export const loadDocumentsMyViewer = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/allMyViewDocument`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MY_VIEWER_REQUEST,
                {
                    type: CORE_GET_MY_VIEWER_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_MY_VIEWER_FAILURE
            ]
        }
    }
}
export const documentById = (code, id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_BY_ID_REQUEST,
                {
                    type: CORE_GET_DOC_BY_ID_SUCCESS,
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
                CORE_GET_DOC_BY_ID_FAILURE
            ]
        }
    }
}
export const getDocumenMemo = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/memo`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_MEMO_REQUEST,
                {
                    type: CORE_GET_DOC_MEMO_SUCCESS,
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
                CORE_GET_DOC_MEMO_FAILURE
            ]
        }
    }
}
export const documentApprovalById = (id, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documentApprovalFlow/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_APPROVAL_BY_ID_REQUEST,
                {
                    type: CORE_GET_DOC_APPROVAL_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_APPROVAL_BY_ID_FAILURE
            ]
        }
    }
}
export const documentApproval = (type, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documentApprovalFlow?code=${type}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_APPROVAL_BY_CODE_REQUEST,
                {
                    type: CORE_GET_DOC_APPROVAL_BY_CODE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_APPROVAL_BY_CODE_FAILURE
            ]
        }
    }
}
export const createDocument = (type, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/${type}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_DOCUMENT_REQUEST,
                {
                    type: CORE_CREATE_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_CREATE_DOCUMENT_FAILURE
            ]
        }
    }
}
export const updateDocument = (body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/${body.id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_DOCUMENT_REQUEST,
                {
                    type: CORE_UPDATE_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_UPDATE_DOCUMENT_FAILURE
            ]
        }
    }
}
export const commentDocument = (id, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/comment/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_COMMENT_DOCUMENT_REQUEST,
                {
                    type: CORE_COMMENT_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_COMMENT_DOCUMENT_FAILURE
            ]
        }
    }
}
export const submitDocument = (id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/submit/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_SUBMIT_DOCUMENT_REQUEST,
                {
                    type: CORE_SUBMIT_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_SUBMIT_DOCUMENT_FAILURE
            ]
        }
    }
}
export const cancelDocument = (id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/cancel/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_CANCEL_DOCUMENT_REQUEST,
                {
                    type: CORE_CANCEL_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_CANCEL_DOCUMENT_FAILURE
            ]
        }
    }
}
export const approveDocument = (id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/approve/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_APPROVE_DOCUMENT_REQUEST,
                {
                    type: CORE_APPROVE_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_APPROVE_DOCUMENT_FAILURE
            ]
        }
    }
}
export const questionDocument = (message, id, action) => {
    let result = null
    let body = {
        message: message
    }
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/question/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_QUESTION_DOCUMENT_REQUEST,
                {
                    type: CORE_QUESTION_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_QUESTION_DOCUMENT_FAILURE
            ]
        }
    }
}
export const rejectDocument = (message, id, action) => {
    let result = null
    let body = {
        message: message
    }
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/reject/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_REJECT_DOCUMENT_REQUEST,
                {
                    type: CORE_REJECT_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_REJECT_DOCUMENT_FAILURE
            ]
        }
    }
}
export const documentWithDoctype = (type, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/${type}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_TYPE_BY_CODE_REQUEST,
                {
                    type: CORE_GET_DOC_TYPE_BY_CODE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_TYPE_BY_CODE_FAILURE
            ]
        }
    }
}
export const documentWithDoctypeFinance = (type, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/withdrawType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOC_TYPE_BY_FINANCE_REQUEST,
                {
                    type: CORE_GET_DOC_TYPE_BY_FINANCE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_DOC_TYPE_BY_FINANCE_FAILURE
            ]
        }
    }
}
export const purchasePersonOptionType = (type, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/purchasePersonOption`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_PC_OPTIONS_REQUEST,
                {
                    type: CORE_GET_PC_OPTIONS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_PC_OPTIONS_FAILURE
            ]
        }
    }
}
export const customerEntertainType = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/customerEntertainType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_REQUEST,
                {
                    type: CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_FAILURE
            ]
        }
    }
}
export const transportType = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/transportType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_TRANSPOT_TYPE_REQUEST,
                {
                    type: CORE_GET_TRANSPOT_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_TRANSPOT_TYPE_FAILURE
            ]
        }
    }
}
export const oilType = (date, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/service/oilprice/${date}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_OIL_TYPE_REQUEST,
                {
                    type: CORE_GET_OIL_TYPE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_OIL_TYPE_FAILURE
            ]
        }
    }
}
export const uploadFilesDocument = (id, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/attach/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPLOAD_FILE_DOCUMENT_REQUEST,
                {
                    type: CORE_UPLOAD_FILE_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_UPLOAD_FILE_DOCUMENT_FAILURE
            ]
        }
    }
}
export const deleteFileDocument = (docId, fileId, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/attach/${docId}/${fileId}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DELETE_FILE_DOCUMENT_REQUEST,
                {
                    type: CORE_DELETE_FILE_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_DELETE_FILE_DOCUMENT_FAILURE
            ]
        }
    }
}
export const projectList = (type, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/project`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_PROJECT_OPTIONS_REQUEST,
                {
                    type: CORE_GET_PROJECT_OPTIONS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_PROJECT_OPTIONS_FAILURE
            ]
        }
    }
}
export const onAddToComment = (docId, id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/addToComment/${docId}/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_ADD_COMMENT_DOCUMENT_REQUEST,
                {
                    type: CORE_ADD_COMMENT_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_ADD_COMMENT_DOCUMENT_FAILURE
            ]
        }
    }
}
export const addViewerDocument = (docId, id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/viewer/${docId}/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_ADD_VIEWER_DOCUMENT_REQUEST,
                {
                    type: CORE_ADD_VIEWER_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_ADD_VIEWER_DOCUMENT_FAILURE
            ]
        }
    }
}
export const deleteViewerDocument = (docId, id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/viewer/${docId}/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DELETE_VIEWER_DOCUMENT_REQUEST,
                {
                    type: CORE_DELETE_VIEWER_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_DELETE_VIEWER_DOCUMENT_FAILURE
            ]
        }
    }
}

export const createProject = (body, action) => {
    console.log('body', body)
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/project`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PROJECT_DOCUMENT_REQUEST,
                {
                    type: CORE_CREATE_PROJECT_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_CREATE_PROJECT_DOCUMENT_FAILURE
            ]
        }
    }
}
export const delegateDocument = (docId, userId, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documents/delegate/${docId}/${userId}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DOC_DELEGATE_USER_REQUEST,
                {
                    type: CORE_DOC_DELEGATE_USER_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_DOC_DELEGATE_USER_FAILURE
            ]
        }
    }
}
