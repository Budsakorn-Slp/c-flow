import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_CURRENCY_REQUEST,
    CORE_LOAD_CURRENCY_SUCCESS,
    CORE_LOAD_CURRENCY_FAILURE,

    CORE_LOAD_CURRENCY_BY_ID_REQUEST,
    CORE_LOAD_CURRENCY_BY_ID_SUCCESS,
    CORE_LOAD_CURRENCY_BY_ID_FAILURE,

    CORE_CREATE_CURRENCY_REQUEST,
    CORE_CREATE_CURRENCY_SUCCESS,
    CORE_CREATE_CURRENCY_FAILURE,

    CORE_UPDATE_CURRENCY_REQUEST,
    CORE_UPDATE_CURRENCY_SUCCESS,
    CORE_UPDATE_CURRENCY_FAILURE,

    CORE_DELETE_CURRENCY_REQUEST,
    CORE_DELETE_CURRENCY_SUCCESS,
    CORE_DELETE_CURRENCY_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllCurrency = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/currency`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_CURRENCY_REQUEST,
                {
                    type: CORE_LOAD_CURRENCY_SUCCESS,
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
                CORE_LOAD_CURRENCY_FAILURE,
            ],
        },
    };
};


export const loadCurrencyById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/currency/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_CURRENCY_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_CURRENCY_BY_ID_SUCCESS,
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
                CORE_LOAD_CURRENCY_BY_ID_FAILURE,
            ],
        },
    };
};

export const createCurrency = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/currency`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_CURRENCY_REQUEST,
                {
                    type: CORE_CREATE_CURRENCY_SUCCESS,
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
                CORE_CREATE_CURRENCY_FAILURE,
            ],
        },
    };
};

export const updateCurrency = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/currency/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_CURRENCY_REQUEST,
                {
                    type: CORE_UPDATE_CURRENCY_SUCCESS,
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
                CORE_UPDATE_CURRENCY_FAILURE,
            ],
        },
    };
};

export const deleteCurrency = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/currency/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_CURRENCY_REQUEST,
                {
                    type: CORE_DELETE_CURRENCY_SUCCESS,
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
                CORE_DELETE_CURRENCY_FAILURE,
            ],
        },
    };
};



