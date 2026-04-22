import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_VENDER_REQUEST,
    CORE_LOAD_VENDER_SUCCESS,
    CORE_LOAD_VENDER_FAILURE,

    CORE_LOAD_VENDER_BY_ID_REQUEST,
    CORE_LOAD_VENDER_BY_ID_SUCCESS,
    CORE_LOAD_VENDER_BY_ID_FAILURE,

    CORE_CREATE_VENDER_REQUEST,
    CORE_CREATE_VENDER_SUCCESS,
    CORE_CREATE_VENDER_FAILURE,

    CORE_UPDATE_VENDER_REQUEST,
    CORE_UPDATE_VENDER_SUCCESS,
    CORE_UPDATE_VENDER_FAILURE,

    CORE_DELETE_VENDER_REQUEST,
    CORE_DELETE_VENDER_SUCCESS,
    CORE_DELETE_VENDER_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllVender = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/vender`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_VENDER_REQUEST,
                {
                    type: CORE_LOAD_VENDER_SUCCESS,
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
                CORE_LOAD_VENDER_FAILURE,
            ],
        },
    };
};


export const loadVenderById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/vender/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_VENDER_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_VENDER_BY_ID_SUCCESS,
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
                CORE_LOAD_VENDER_BY_ID_FAILURE,
            ],
        },
    };
};

export const createVender = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/vender`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_VENDER_REQUEST,
                {
                    type: CORE_CREATE_VENDER_SUCCESS,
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
                CORE_CREATE_VENDER_FAILURE,
            ],
        },
    };
};

export const updateVender = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/vender/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_VENDER_REQUEST,
                {
                    type: CORE_UPDATE_VENDER_SUCCESS,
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
                CORE_UPDATE_VENDER_FAILURE,
            ],
        },
    };
};

export const deleteVender = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/vender/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_VENDER_REQUEST,
                {
                    type: CORE_DELETE_VENDER_SUCCESS,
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
                CORE_DELETE_VENDER_FAILURE,
            ],
        },
    };
};



