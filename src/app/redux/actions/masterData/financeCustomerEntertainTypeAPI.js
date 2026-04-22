import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
    CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
    CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,

    CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_BY_ID_REQUEST,
    CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_BY_ID_SUCCESS,
    CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_BY_ID_FAILURE,

    CORE_CREATE_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
    CORE_CREATE_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
    CORE_CREATE_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,

    CORE_UPDATE_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
    CORE_UPDATE_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
    CORE_UPDATE_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,

    CORE_DELETE_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
    CORE_DELETE_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
    CORE_DELETE_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllFinanceCustomerEntertainType = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/customerEntertainType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
                {
                    type: CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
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
                CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,
            ],
        },
    };
};


export const loadFinanceCustomerEntertainTypeById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/customerEntertainType/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_BY_ID_SUCCESS,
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
                CORE_LOAD_FINANCE_CUSTOMER_ENTERTAIN_BY_ID_FAILURE,
            ],
        },
    };
};

export const createFinanceCustomerEntertainType = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/financeCustomerEntertainType`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
                {
                    type: CORE_CREATE_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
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
                CORE_CREATE_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,
            ],
        },
    };
};

export const updateFinanceCustomerEntertainType = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/financeCustomerEntertainType/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
                {
                    type: CORE_UPDATE_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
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
                CORE_UPDATE_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,
            ],
        },
    };
};

export const deleteFinanceCustomerEntertainType = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/financeCustomerEntertainType/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_FINANCE_CUSTOMER_ENTERTAIN_REQUEST,
                {
                    type: CORE_DELETE_FINANCE_CUSTOMER_ENTERTAIN_SUCCESS,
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
                CORE_DELETE_FINANCE_CUSTOMER_ENTERTAIN_FAILURE,
            ],
        },
    };
};



