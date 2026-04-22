import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_FINANCE_WITHDRAW_REQUEST,
    CORE_LOAD_FINANCE_WITHDRAW_SUCCESS,
    CORE_LOAD_FINANCE_WITHDRAW_FAILURE,

    CORE_LOAD_FINANCE_WITHDRAW_BY_ID_REQUEST,
    CORE_LOAD_FINANCE_WITHDRAW_BY_ID_SUCCESS,
    CORE_LOAD_FINANCE_WITHDRAW_BY_ID_FAILURE,

    CORE_CREATE_FINANCE_WITHDRAW_REQUEST,
    CORE_CREATE_FINANCE_WITHDRAW_SUCCESS,
    CORE_CREATE_FINANCE_WITHDRAW_FAILURE,

    CORE_UPDATE_FINANCE_WITHDRAW_REQUEST,
    CORE_UPDATE_FINANCE_WITHDRAW_SUCCESS,
    CORE_UPDATE_FINANCE_WITHDRAW_FAILURE,

    CORE_DELETE_FINANCE_WITHDRAW_REQUEST,
    CORE_DELETE_FINANCE_WITHDRAW_SUCCESS,
    CORE_DELETE_FINANCE_WITHDRAW_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllFinanceWithdrawType = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/withdrawType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_FINANCE_WITHDRAW_REQUEST,
                {
                    type: CORE_LOAD_FINANCE_WITHDRAW_SUCCESS,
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
                CORE_LOAD_FINANCE_WITHDRAW_FAILURE,
            ],
        },
    };
};


export const loadFinanceWithdrawTypeById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/finance/withdrawType/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_FINANCE_WITHDRAW_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_FINANCE_WITHDRAW_BY_ID_SUCCESS,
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
                CORE_LOAD_FINANCE_WITHDRAW_BY_ID_FAILURE,
            ],
        },
    };
};

export const createFinanceWithdrawType = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/financeWithdrawType`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_FINANCE_WITHDRAW_REQUEST,
                {
                    type: CORE_CREATE_FINANCE_WITHDRAW_SUCCESS,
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
                CORE_CREATE_FINANCE_WITHDRAW_FAILURE,
            ],
        },
    };
};

export const updateFinanceWithdrawType = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/financeWithdrawType/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_FINANCE_WITHDRAW_REQUEST,
                {
                    type: CORE_UPDATE_FINANCE_WITHDRAW_SUCCESS,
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
                CORE_UPDATE_FINANCE_WITHDRAW_FAILURE,
            ],
        },
    };
};

export const deleteFinanceWithdrawType = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/financeWithdrawType/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_FINANCE_WITHDRAW_REQUEST,
                {
                    type: CORE_DELETE_FINANCE_WITHDRAW_SUCCESS,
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
                CORE_DELETE_FINANCE_WITHDRAW_FAILURE,
            ],
        },
    };
};



