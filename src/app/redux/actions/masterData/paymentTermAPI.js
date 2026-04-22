import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_PAYMENT_TERM_REQUEST,
    CORE_LOAD_PAYMENT_TERM_SUCCESS,
    CORE_LOAD_PAYMENT_TERM_FAILURE,

    CORE_LOAD_PAYMENT_TERM_BY_ID_REQUEST,
    CORE_LOAD_PAYMENT_TERM_BY_ID_SUCCESS,
    CORE_LOAD_PAYMENT_TERM_BY_ID_FAILURE,

    CORE_CREATE_PAYMENT_TERM_REQUEST,
    CORE_CREATE_PAYMENT_TERM_SUCCESS,
    CORE_CREATE_PAYMENT_TERM_FAILURE,

    CORE_UPDATE_PAYMENT_TERM_REQUEST,
    CORE_UPDATE_PAYMENT_TERM_SUCCESS,
    CORE_UPDATE_PAYMENT_TERM_FAILURE,

    CORE_DELETE_PAYMENT_TERM_REQUEST,
    CORE_DELETE_PAYMENT_TERM_SUCCESS,
    CORE_DELETE_PAYMENT_TERM_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllPaymentTerm = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/paymentTerm`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PAYMENT_TERM_REQUEST,
                {
                    type: CORE_LOAD_PAYMENT_TERM_SUCCESS,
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
                CORE_LOAD_PAYMENT_TERM_FAILURE,
            ],
        },
    };
};


export const loadPaymentTermById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/paymentTerm/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PAYMENT_TERM_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_PAYMENT_TERM_BY_ID_SUCCESS,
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
                CORE_LOAD_PAYMENT_TERM_BY_ID_FAILURE,
            ],
        },
    };
};

export const createPaymentTerm = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/paymentTerm`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PAYMENT_TERM_REQUEST,
                {
                    type: CORE_CREATE_PAYMENT_TERM_SUCCESS,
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
                CORE_CREATE_PAYMENT_TERM_FAILURE,
            ],
        },
    };
};

export const updatePaymentTerm = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/paymentTerm/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_PAYMENT_TERM_REQUEST,
                {
                    type: CORE_UPDATE_PAYMENT_TERM_SUCCESS,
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
                CORE_UPDATE_PAYMENT_TERM_FAILURE,
            ],
        },
    };
};

export const deletePaymentTerm = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/paymentTerm/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_PAYMENT_TERM_REQUEST,
                {
                    type: CORE_DELETE_PAYMENT_TERM_SUCCESS,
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
                CORE_DELETE_PAYMENT_TERM_FAILURE,
            ],
        },
    };
};



