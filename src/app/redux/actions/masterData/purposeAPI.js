import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_PURPOSE_REQUEST,
    CORE_LOAD_PURPOSE_SUCCESS,
    CORE_LOAD_PURPOSE_FAILURE,

    CORE_LOAD_PURPOSE_BY_ID_REQUEST,
    CORE_LOAD_PURPOSE_BY_ID_SUCCESS,
    CORE_LOAD_PURPOSE_BY_ID_FAILURE,

    CORE_CREATE_PURPOSE_REQUEST,
    CORE_CREATE_PURPOSE_SUCCESS,
    CORE_CREATE_PURPOSE_FAILURE,

    CORE_UPDATE_PURPOSE_REQUEST,
    CORE_UPDATE_PURPOSE_SUCCESS,
    CORE_UPDATE_PURPOSE_FAILURE,

    CORE_DELETE_PURPOSE_REQUEST,
    CORE_DELETE_PURPOSE_SUCCESS,
    CORE_DELETE_PURPOSE_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllPurpose = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/purpose`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PURPOSE_REQUEST,
                {
                    type: CORE_LOAD_PURPOSE_SUCCESS,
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
                CORE_LOAD_PURPOSE_FAILURE,
            ],
        },
    };
};


export const loadPurposeById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/purpose/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PURPOSE_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_PURPOSE_BY_ID_SUCCESS,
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
                CORE_LOAD_PURPOSE_BY_ID_FAILURE,
            ],
        },
    };
};

export const createPurpose = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/purpose`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PURPOSE_REQUEST,
                {
                    type: CORE_CREATE_PURPOSE_SUCCESS,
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
                CORE_CREATE_PURPOSE_FAILURE,
            ],
        },
    };
};

export const updatePurpose = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/purpose/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_PURPOSE_REQUEST,
                {
                    type: CORE_UPDATE_PURPOSE_SUCCESS,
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
                CORE_UPDATE_PURPOSE_FAILURE,
            ],
        },
    };
};

export const deletePurpose = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/purpose/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_PURPOSE_REQUEST,
                {
                    type: CORE_DELETE_PURPOSE_SUCCESS,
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
                CORE_DELETE_PURPOSE_FAILURE,
            ],
        },
    };
};



