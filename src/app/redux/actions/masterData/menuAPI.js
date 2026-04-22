import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_MENU_REQUEST,
    CORE_LOAD_MENU_SUCCESS,
    CORE_LOAD_MENU_FAILURE,

    CORE_LOAD_MENU_BY_ID_REQUEST,
    CORE_LOAD_MENU_BY_ID_SUCCESS,
    CORE_LOAD_MENU_BY_ID_FAILURE,

    CORE_CREATE_MENU_REQUEST,
    CORE_CREATE_MENU_SUCCESS,
    CORE_CREATE_MENU_FAILURE,

    CORE_UPDATE_MENU_REQUEST,
    CORE_UPDATE_MENU_SUCCESS,
    CORE_UPDATE_MENU_FAILURE,

    CORE_DELETE_MENU_REQUEST,
    CORE_DELETE_MENU_SUCCESS,
    CORE_DELETE_MENU_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllMenu = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menu`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_MENU_REQUEST,
                {
                    type: CORE_LOAD_MENU_SUCCESS,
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
                CORE_LOAD_MENU_FAILURE,
            ],
        },
    };
};


export const loadMenuById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menu/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_MENU_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_MENU_BY_ID_SUCCESS,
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
                CORE_LOAD_MENU_BY_ID_FAILURE,
            ],
        },
    };
};

export const createMenu = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menu`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_MENU_REQUEST,
                {
                    type: CORE_CREATE_MENU_SUCCESS,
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
                CORE_CREATE_MENU_FAILURE,
            ],
        },
    };
};

export const updateMenu = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menu/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_MENU_REQUEST,
                {
                    type: CORE_UPDATE_MENU_SUCCESS,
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
                CORE_UPDATE_MENU_FAILURE,
            ],
        },
    };
};

export const deleteMenu = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menu/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_MENU_REQUEST,
                {
                    type: CORE_DELETE_MENU_SUCCESS,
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
                CORE_DELETE_MENU_FAILURE,
            ],
        },
    };
};



