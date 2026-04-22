import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_REQUEST,
    CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_SUCCESS,
    CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_FAILURE,

    CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_REQUEST,
    CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_SUCCESS,
    CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_FAILURE,

    CORE_UPDATE_APPROVE_FLOW_DOCUMENT_REQUEST,
    CORE_UPDATE_APPROVE_FLOW_DOCUMENT_SUCCESS,
    CORE_UPDATE_APPROVE_FLOW_DOCUMENT_FAILURE,


} from '../../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllApproveFlowDocument = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documentApprovalFlow`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_REQUEST,
                {
                    type: CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action();
                        }
                    },
                },
                CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_FAILURE,
            ],
        },
    };
};



export const loadDocumentApprovalFlowById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/documentApprovalFlow/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action();
                        }
                    },
                },
                CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_FAILURE,
            ],
        },
    };
};



export const updateDocumentApprovalFlow = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/documentApprovalFlow`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_APPROVE_FLOW_DOCUMENT_REQUEST,
                {
                    type: CORE_UPDATE_APPROVE_FLOW_DOCUMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    },
                },
                CORE_UPDATE_APPROVE_FLOW_DOCUMENT_FAILURE,
            ],
        },
    };
};
