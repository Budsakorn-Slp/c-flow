import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_OUT_SITE_TYPE_REQUEST,
    CORE_LOAD_OUT_SITE_TYPE_SUCCESS,
    CORE_LOAD_OUT_SITE_TYPE_FAILURE,

    CORE_LOAD_OUT_SITE_TYPE_BY_ID_REQUEST,
    CORE_LOAD_OUT_SITE_TYPE_BY_ID_SUCCESS,
    CORE_LOAD_OUT_SITE_TYPE_BY_ID_FAILURE,

    CORE_CREATE_OUT_SITE_TYPE_REQUEST,
    CORE_CREATE_OUT_SITE_TYPE_SUCCESS,
    CORE_CREATE_OUT_SITE_TYPE_FAILURE,

    CORE_UPDATE_OUT_SITE_TYPE_REQUEST,
    CORE_UPDATE_OUT_SITE_TYPE_SUCCESS,
    CORE_UPDATE_OUT_SITE_TYPE_FAILURE,

    CORE_DELETE_OUT_SITE_TYPE_REQUEST,
    CORE_DELETE_OUT_SITE_TYPE_SUCCESS,
    CORE_DELETE_OUT_SITE_TYPE_FAILURE,

} from '../../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllOutSiteType = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/hrleaveOutsiteType`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_OUT_SITE_TYPE_REQUEST,
                {
                    type: CORE_LOAD_OUT_SITE_TYPE_SUCCESS,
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
                CORE_LOAD_OUT_SITE_TYPE_FAILURE,
            ],
        },
    };
};


export const loadOutSiteTypeById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/hrleaveOutsiteType/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_OUT_SITE_TYPE_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_OUT_SITE_TYPE_BY_ID_SUCCESS,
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
                CORE_LOAD_OUT_SITE_TYPE_BY_ID_FAILURE,
            ],
        },
    };
};

export const createOutSiteType = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/hrleaveOutsiteType`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_OUT_SITE_TYPE_REQUEST,
                {
                    type: CORE_CREATE_OUT_SITE_TYPE_SUCCESS,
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
                CORE_CREATE_OUT_SITE_TYPE_FAILURE,
            ],
        },
    };
};

export const updateOutSiteType = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/hrleaveOutsiteType/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_OUT_SITE_TYPE_REQUEST,
                {
                    type: CORE_UPDATE_OUT_SITE_TYPE_SUCCESS,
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
                CORE_UPDATE_OUT_SITE_TYPE_FAILURE,
            ],
        },
    };
};

export const deleteOutSiteType = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/hrleaveOutsiteType/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_OUT_SITE_TYPE_REQUEST,
                {
                    type: CORE_DELETE_OUT_SITE_TYPE_SUCCESS,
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
                CORE_DELETE_OUT_SITE_TYPE_FAILURE,
            ],
        },
    };
};



