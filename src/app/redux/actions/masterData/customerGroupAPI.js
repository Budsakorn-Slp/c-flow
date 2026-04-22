import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_CUSTOMER_GROUP_REQUEST,
    CORE_LOAD_CUSTOMER_GROUP_SUCCESS,
    CORE_LOAD_CUSTOMER_GROUP_FAILURE,

    CORE_LOAD_CUSTOMER_GROUP_BY_ID_REQUEST,
    CORE_LOAD_CUSTOMER_GROUP_BY_ID_SUCCESS,
    CORE_LOAD_CUSTOMER_GROUP_BY_ID_FAILURE,

    CORE_CREATE_CUSTOMER_GROUP_REQUEST,
    CORE_CREATE_CUSTOMER_GROUP_SUCCESS,
    CORE_CREATE_CUSTOMER_GROUP_FAILURE,

    CORE_UPDATE_CUSTOMER_GROUP_REQUEST,
    CORE_UPDATE_CUSTOMER_GROUP_SUCCESS,
    CORE_UPDATE_CUSTOMER_GROUP_FAILURE,

    CORE_DELETE_CUSTOMER_GROUP_REQUEST,
    CORE_DELETE_CUSTOMER_GROUP_SUCCESS,
    CORE_DELETE_CUSTOMER_GROUP_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllCustomerGroup = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/customerGroup`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_CUSTOMER_GROUP_REQUEST,
                {
                    type: CORE_LOAD_CUSTOMER_GROUP_SUCCESS,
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
                CORE_LOAD_CUSTOMER_GROUP_FAILURE,
            ],
        },
    };
};


export const loadCustomerGroupById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/customerGroup/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_CUSTOMER_GROUP_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_CUSTOMER_GROUP_BY_ID_SUCCESS,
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
                CORE_LOAD_CUSTOMER_GROUP_BY_ID_FAILURE,
            ],
        },
    };
};

export const createCustomerGroup = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/customerGroup`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_CUSTOMER_GROUP_REQUEST,
                {
                    type: CORE_CREATE_CUSTOMER_GROUP_SUCCESS,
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
                CORE_CREATE_CUSTOMER_GROUP_FAILURE,
            ],
        },
    };
};

export const updateCustomerGroup = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/customerGroup/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_CUSTOMER_GROUP_REQUEST,
                {
                    type: CORE_UPDATE_CUSTOMER_GROUP_SUCCESS,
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
                CORE_UPDATE_CUSTOMER_GROUP_FAILURE,
            ],
        },
    };
};

export const deleteCustomerGroup = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/customerGroup/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_CUSTOMER_GROUP_REQUEST,
                {
                    type: CORE_DELETE_CUSTOMER_GROUP_SUCCESS,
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
                CORE_DELETE_CUSTOMER_GROUP_FAILURE,
            ],
        },
    };
};



