import { CALL_API } from 'Middlewares';
import {
    CORE_GET_ALL_DOMAIN_REQUEST,
    CORE_GET_ALL_DOMAIN_SUCCESS,
    CORE_GET_ALL_DOMAIN_FAILURE,
    CORE_CREATE_DOMAIN_REQUEST,
    CORE_CREATE_DOMAIN_SUCCESS,
    CORE_CREATE_DOMAIN_FAILURE,
    CORE_UPDATE_DOMAIN_REQUEST,
    CORE_UPDATE_DOMAIN_SUCCESS,
    CORE_UPDATE_DOMAIN_FAILURE,
    CORE_GET_DOMAIN_ID_REQUEST,
    CORE_GET_DOMAIN_ID_SUCCESS,
    CORE_GET_DOMAIN_ID_FAILURE,
    CORE_GET_CHANGE_EXPIRE_REQUEST,
    CORE_GET_CHANGE_EXPIRE_SUCCESS,
    CORE_GET_CHANGE_EXPIRE_FAILURE
} from '../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const getAllDomain = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/allowdomain`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ALL_DOMAIN_REQUEST,
                {
                    type: CORE_GET_ALL_DOMAIN_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action();
                        }
                    }
                },
                CORE_GET_ALL_DOMAIN_FAILURE
            ]
        }
    };
};

export const createDomain = (body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/allowdomain`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_DOMAIN_REQUEST,
                {
                    type: CORE_CREATE_DOMAIN_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result);
                        }
                    }
                },
                CORE_CREATE_DOMAIN_FAILURE
            ]
        }
    };
};

export const updateDomain = (id, body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/allowdomain/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_DOMAIN_REQUEST,
                {
                    type: CORE_UPDATE_DOMAIN_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result);
                        }
                    }
                },
                CORE_UPDATE_DOMAIN_FAILURE
            ]
        }
    };
};
export const getDomainById = (id) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/allowdomain/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_DOMAIN_ID_REQUEST,
                {
                    type: CORE_GET_DOMAIN_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    }
                },
                CORE_GET_DOMAIN_ID_FAILURE
            ]
        }
    };
};
export const changeStatusExpire = (id, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/allowdomain/expire/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_CHANGE_EXPIRE_REQUEST,
                {
                    type: CORE_GET_CHANGE_EXPIRE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result);
                        }
                    }
                },
                CORE_GET_CHANGE_EXPIRE_FAILURE
            ]
        }
    };
};
