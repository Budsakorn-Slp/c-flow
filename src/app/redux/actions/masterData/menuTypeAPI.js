import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_MENU_TYPE_REQUEST,
    CORE_LOAD_MENU_TYPE_SUCCESS,
    CORE_LOAD_MENU_TYPE_FAILURE,

    CORE_LOAD_MENU_TYPE_BY_ID_REQUEST,
    CORE_LOAD_MENU_TYPE_BY_ID_SUCCESS,
    CORE_LOAD_MENU_TYPE_BY_ID_FAILURE,

    CORE_CREATE_MENU_TYPE_REQUEST,
    CORE_CREATE_MENU_TYPE_SUCCESS,
    CORE_CREATE_MENU_TYPE_FAILURE,

    CORE_UPDATE_MENU_TYPE_REQUEST,
    CORE_UPDATE_MENU_TYPE_SUCCESS,
    CORE_UPDATE_MENU_TYPE_FAILURE,

    CORE_DELETE_MENU_TYPE_REQUEST,
    CORE_DELETE_MENU_TYPE_SUCCESS,
    CORE_DELETE_MENU_TYPE_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllMenuType = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menutypes`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_MENU_TYPE_REQUEST,
                {
                    type: CORE_LOAD_MENU_TYPE_SUCCESS,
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
                CORE_LOAD_MENU_TYPE_FAILURE,
            ],
        },
    };
};


export const loadMenuTypeById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menutypes/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_MENU_TYPE_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_MENU_TYPE_BY_ID_SUCCESS,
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
                CORE_LOAD_MENU_TYPE_BY_ID_FAILURE,
            ],
        },
    };
};

export const createMenuType = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menutypes`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_MENU_TYPE_REQUEST,
                {
                    type: CORE_CREATE_MENU_TYPE_SUCCESS,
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
                CORE_CREATE_MENU_TYPE_FAILURE,
            ],
        },
    };
};

export const updateMenuType = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menutypes/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_MENU_TYPE_REQUEST,
                {
                    type: CORE_UPDATE_MENU_TYPE_SUCCESS,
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
                CORE_UPDATE_MENU_TYPE_FAILURE,
            ],
        },
    };
};

export const deleteMenuType = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menutypes/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_MENU_TYPE_REQUEST,
                {
                    type: CORE_DELETE_MENU_TYPE_SUCCESS,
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
                CORE_DELETE_MENU_TYPE_FAILURE,
            ],
        },
    };
};



