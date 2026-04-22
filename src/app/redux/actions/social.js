import { CALL_API } from 'Middlewares';
import {
    CORE_GET_ALL_SOCIAL_REQUEST,
    CORE_GET_ALL_SOCIAL_SUCCESS,
    CORE_GET_ALL_SOCIAL_FAILURE,
    CORE_UPDATE_SOCIAL_USER_REQUEST,
    CORE_UPDATE_SOCIAL_USER_SUCCESS,
    CORE_UPDATE_SOCIAL_USER_FAILURE,
    CORE_ADMIN_CREATE_SOCIAL_REQUEST,
    CORE_ADMIN_CREATE_SOCIAL_SUCCESS,
    CORE_ADMIN_CREATE_SOCIAL_FAILURE,
    CORE_GET_ALL_SOCIAL_ADMIN_REQUEST,
    CORE_GET_ALL_SOCIAL_ADMIN_SUCCESS,
    CORE_GET_ALL_SOCIAL_ADMIN_FAILURE,
    CORE_ADMIN_GET_SOCIAL_BY_ID_REQUEST,
    CORE_ADMIN_GET_SOCIAL_BY_ID_SUCCESS,
    CORE_ADMIN_GET_SOCIAL_BY_ID_FAILURE,
    CORE_UPDATE_SOCIAL_BY_ID_REQUEST,
    CORE_UPDATE_SOCIAL_BY_ID_SUCCESS,
    CORE_UPDATE_SOCIAL_BY_ID_FAILURE,
    CORE_ADMIN_DELETE_SOCIAL_BY_ID_REQUEST,
    CORE_ADMIN_DELETE_SOCIAL_BY_ID_SUCCESS,
    CORE_ADMIN_DELETE_SOCIAL_BY_ID_FAILURE,
    //---------------------------------
    CORE_UPDATE_SOCIAL_REQUEST,
    CORE_UPDATE_SOCIAL_SUCCESS,
    CORE_UPDATE_SOCIAL_FAILURE,

} from '../types';
import { CORE_API_ENDPOINT } from 'Lib';
import { id } from 'date-fns/locale';

export const loadAllSocial = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/social`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ALL_SOCIAL_REQUEST,
                {
                    type: CORE_GET_ALL_SOCIAL_SUCCESS,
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
                CORE_GET_ALL_SOCIAL_FAILURE
            ]
        }
    };
};

export const updateSocialUser = (body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/user/changemysocial`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_SOCIAL_USER_REQUEST,
                {
                    type: CORE_UPDATE_SOCIAL_USER_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    }
                },
                CORE_UPDATE_SOCIAL_USER_FAILURE
            ]
        }
    };
};

export const updateSocial = (id, body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_SOCIAL_REQUEST,
                {
                    type: CORE_UPDATE_SOCIAL_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    }
                },
                CORE_UPDATE_SOCIAL_FAILURE
            ]
        }
    };
};
export const loadAllSocialAdmin = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ALL_SOCIAL_ADMIN_REQUEST,
                {
                    type: CORE_GET_ALL_SOCIAL_ADMIN_SUCCESS,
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
                CORE_GET_ALL_SOCIAL_ADMIN_FAILURE
            ]
        }
    };
};
export const createSocialAdmin = (body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_ADMIN_CREATE_SOCIAL_REQUEST,
                {
                    type: CORE_ADMIN_CREATE_SOCIAL_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    }
                },
                CORE_ADMIN_CREATE_SOCIAL_FAILURE
            ]
        }
    };
};
export const callGetSocialById = (id, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/social/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_ADMIN_GET_SOCIAL_BY_ID_REQUEST,
                {
                    type: CORE_ADMIN_GET_SOCIAL_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    }
                },
                CORE_ADMIN_GET_SOCIAL_BY_ID_FAILURE
            ]
        }
    };
};

export const updateSocialById = (id, body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/social/${id}`,
            method: 'PATCH',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_UPDATE_SOCIAL_BY_ID_REQUEST,
                {
                    type: CORE_UPDATE_SOCIAL_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    }
                },
                CORE_UPDATE_SOCIAL_BY_ID_FAILURE
            ]
        }
    };
};
export const deleteSocial = (id, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/social/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_ADMIN_DELETE_SOCIAL_BY_ID_REQUEST,
                {
                    type: CORE_ADMIN_DELETE_SOCIAL_BY_ID_SUCCESS,
                    payload(action, state, res) {
                        return true
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    }
                },
                CORE_ADMIN_DELETE_SOCIAL_BY_ID_FAILURE
            ]
        }
    };
};
