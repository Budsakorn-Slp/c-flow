import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_PURCHASE_PERSON_OPTION_REQUEST,
    CORE_LOAD_PURCHASE_PERSON_OPTION_SUCCESS,
    CORE_LOAD_PURCHASE_PERSON_OPTION_FAILURE,

    CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_REQUEST,
    CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_SUCCESS,
    CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_FAILURE,

    CORE_CREATE_PURCHASE_PERSON_OPTION_REQUEST,
    CORE_CREATE_PURCHASE_PERSON_OPTION_SUCCESS,
    CORE_CREATE_PURCHASE_PERSON_OPTION_FAILURE,

    CORE_UPDATE_PURCHASE_PERSON_OPTION_REQUEST,
    CORE_UPDATE_PURCHASE_PERSON_OPTION_SUCCESS,
    CORE_UPDATE_PURCHASE_PERSON_OPTION_FAILURE,

    CORE_DELETE_PURCHASE_PERSON_OPTION_REQUEST,
    CORE_DELETE_PURCHASE_PERSON_OPTION_SUCCESS,
    CORE_DELETE_PURCHASE_PERSON_OPTION_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllPurchasePersonOption = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/withdrawType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PURCHASE_PERSON_OPTION_REQUEST,
                {
                    type: CORE_LOAD_PURCHASE_PERSON_OPTION_SUCCESS,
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
                CORE_LOAD_PURCHASE_PERSON_OPTION_FAILURE,
            ],
        },
    };
};


export const loadPurchasePersonOptionById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/withdrawType/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_SUCCESS,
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
                CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_FAILURE,
            ],
        },
    };
};

export const createPurchasePersonOption = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/purchasePersonOption`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PURCHASE_PERSON_OPTION_REQUEST,
                {
                    type: CORE_CREATE_PURCHASE_PERSON_OPTION_SUCCESS,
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
                CORE_CREATE_PURCHASE_PERSON_OPTION_FAILURE,
            ],
        },
    };
};

export const updatePurchasePersonOption = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/purchasePersonOption/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_PURCHASE_PERSON_OPTION_REQUEST,
                {
                    type: CORE_UPDATE_PURCHASE_PERSON_OPTION_SUCCESS,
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
                CORE_UPDATE_PURCHASE_PERSON_OPTION_FAILURE,
            ],
        },
    };
};

export const deletePurchasePersonOption = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/purchasePersonOption/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_PURCHASE_PERSON_OPTION_REQUEST,
                {
                    type: CORE_DELETE_PURCHASE_PERSON_OPTION_SUCCESS,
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
                CORE_DELETE_PURCHASE_PERSON_OPTION_FAILURE,
            ],
        },
    };
};



