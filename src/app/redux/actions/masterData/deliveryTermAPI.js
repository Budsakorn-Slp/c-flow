import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_DELIVERY_TERM_REQUEST,
    CORE_LOAD_DELIVERY_TERM_SUCCESS,
    CORE_LOAD_DELIVERY_TERM_FAILURE,

    CORE_LOAD_DELIVERY_TERM_BY_ID_REQUEST,
    CORE_LOAD_DELIVERY_TERM_BY_ID_SUCCESS,
    CORE_LOAD_DELIVERY_TERM_BY_ID_FAILURE,

    CORE_CREATE_DELIVERY_TERM_REQUEST,
    CORE_CREATE_DELIVERY_TERM_SUCCESS,
    CORE_CREATE_DELIVERY_TERM_FAILURE,

    CORE_UPDATE_DELIVERY_TERM_REQUEST,
    CORE_UPDATE_DELIVERY_TERM_SUCCESS,
    CORE_UPDATE_DELIVERY_TERM_FAILURE,

    CORE_DELETE_DELIVERY_TERM_REQUEST,
    CORE_DELETE_DELIVERY_TERM_SUCCESS,
    CORE_DELETE_DELIVERY_TERM_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllDeliveryTerm = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/deliveryTerm`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_DELIVERY_TERM_REQUEST,
                {
                    type: CORE_LOAD_DELIVERY_TERM_SUCCESS,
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
                CORE_LOAD_DELIVERY_TERM_FAILURE,
            ],
        },
    };
};


export const loadDeliveryTermById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/deliveryTerm/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_DELIVERY_TERM_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_DELIVERY_TERM_BY_ID_SUCCESS,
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
                CORE_LOAD_DELIVERY_TERM_BY_ID_FAILURE,
            ],
        },
    };
};

export const createDeliveryTerm = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/deliveryTerm`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_DELIVERY_TERM_REQUEST,
                {
                    type: CORE_CREATE_DELIVERY_TERM_SUCCESS,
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
                CORE_CREATE_DELIVERY_TERM_FAILURE,
            ],
        },
    };
};

export const updateDeliveryTerm = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/deliveryTerm/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_DELIVERY_TERM_REQUEST,
                {
                    type: CORE_UPDATE_DELIVERY_TERM_SUCCESS,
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
                CORE_UPDATE_DELIVERY_TERM_FAILURE,
            ],
        },
    };
};

export const deleteDeliveryTerm = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/deliveryTerm/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_DELIVERY_TERM_REQUEST,
                {
                    type: CORE_DELETE_DELIVERY_TERM_SUCCESS,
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
                CORE_DELETE_DELIVERY_TERM_FAILURE,
            ],
        },
    };
};



