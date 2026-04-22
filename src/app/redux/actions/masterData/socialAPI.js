import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_SOCIAL_REQUEST,
    CORE_LOAD_SOCIAL_SUCCESS,
    CORE_LOAD_SOCIAL_FAILURE,

    CORE_LOAD_SOCIAL_BY_ID_REQUEST,
    CORE_LOAD_SOCIAL_BY_ID_SUCCESS,
    CORE_LOAD_SOCIAL_BY_ID_FAILURE,

    CORE_CREATE_SOCIAL_REQUEST,
    CORE_CREATE_SOCIAL_SUCCESS,
    CORE_CREATE_SOCIAL_FAILURE,

    CORE_UPDATE_SOCIAL_REQUEST,
    CORE_UPDATE_SOCIAL_SUCCESS,
    CORE_UPDATE_SOCIAL_FAILURE,

    CORE_DELETE_SOCIAL_REQUEST,
    CORE_DELETE_SOCIAL_SUCCESS,
    CORE_DELETE_SOCIAL_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllSocial = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/social`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_SOCIAL_REQUEST,
                {
                    type: CORE_LOAD_SOCIAL_SUCCESS,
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
                CORE_LOAD_SOCIAL_FAILURE,
            ],
        },
    };
};


export const loadSocialById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/social/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_SOCIAL_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_SOCIAL_BY_ID_SUCCESS,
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
                CORE_LOAD_SOCIAL_BY_ID_FAILURE,
            ],
        },
    };
};

export const createSocial = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_SOCIAL_REQUEST,
                {
                    type: CORE_CREATE_SOCIAL_SUCCESS,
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
                CORE_CREATE_SOCIAL_FAILURE,
            ],
        },
    };
};

export const updateSocial = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_SOCIAL_REQUEST,
                {
                    type: CORE_UPDATE_SOCIAL_SUCCESS,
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
                CORE_UPDATE_SOCIAL_FAILURE,
            ],
        },
    };
};

export const deleteSocial = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_SOCIAL_REQUEST,
                {
                    type: CORE_DELETE_SOCIAL_SUCCESS,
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
                CORE_DELETE_SOCIAL_FAILURE,
            ],
        },
    };
};



