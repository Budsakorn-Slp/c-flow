import { CALL_API } from 'Middlewares';
import {
    CORE_GET_USERS_REQUEST,
    CORE_GET_USERS_SUCCESS,
    CORE_GET_USERS_FAILURE,
    CORE_GET_USER_INFO_REQUEST,
    CORE_GET_USER_INFO_SUCCESS,
    CORE_GET_USER_INFO_FAILURE,
    CORE_GET_USER_INFO_IMAGE_REQUEST,
    CORE_GET_USER_INFO_IMAGE_SUCCESS,
    CORE_GET_USER_INFO_IMAGE_FAILURE,
    CORE_GET_USER_MENU_BY_ID_REQUEST,
    CORE_GET_USER_MENU_BY_ID_SUCCESS,
    CORE_GET_USER_MENU_BY_ID_FAILURE,
    CORE_CHANGE_USER_INFO_REQUEST,
    CORE_CHANGE_USER_INFO_SUCCESS,
    CORE_CHANGE_USER_INFO_FAILURE,
    CORE_CHANGE_USER_PROFILE_REQUEST,
    CORE_CHANGE_USER_PROFILE_SUCCESS,
    CORE_CHANGE_USER_PROFILE_FAILURE,
    CORE_CHANGE_MENU_FAV_REQUEST,
    CORE_CHANGE_MENU_FAV_SUCCESS,
    CORE_CHANGE_MENU_FAV_FAILURE,
    CORE_GET_TEAM_REQUEST,
    CORE_GET_TEAM_SUCCESS,
    CORE_GET_TEAM_FAILURE,
    CORE_GET_TEAM_BY_ID_REQUEST,
    CORE_GET_TEAM_BY_ID_SUCCESS,
    CORE_GET_TEAM_BY_ID_FAILURE,
    CORE_GET_USER_IN_TEAM_REQUEST,
    CORE_GET_USER_IN_TEAM_SUCCESS,
    CORE_GET_USER_IN_TEAM_FAILURE,
    CORE_ADMIN_CREATE_USER_REQUEST,
    CORE_ADMIN_CREATE_USER_SUCCESS,
    CORE_ADMIN_CREATE_USER_FAILURE
} from '../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const getUserMenuById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/userfavmenu`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_USER_MENU_BY_ID_REQUEST,
                {
                    type: CORE_GET_USER_MENU_BY_ID_SUCCESS,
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
                CORE_GET_USER_MENU_BY_ID_FAILURE,
            ],
        },
    };
};
export const loadUsers = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/user`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_USERS_REQUEST,
                {
                    type: CORE_GET_USERS_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            // console.log("json",json)
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action();
                        }
                    },
                },
                CORE_GET_USERS_FAILURE,
            ],
        },
    };
};
export const loadUserById = (id, action = null) => {
    let url = `${CORE_API_ENDPOINT}/user/myinfo`
    if (id) {
        url = `${CORE_API_ENDPOINT}/user/${id}`
    }
    return {
        [CALL_API]: {
            endpoint: url,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_USER_INFO_REQUEST,
                {
                    type: CORE_GET_USER_INFO_SUCCESS,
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
                CORE_GET_USER_INFO_FAILURE,
            ],
        },
    };
};
export const loadImgUserById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/image/myprofile/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_USER_INFO_IMAGE_REQUEST,
                {
                    type: CORE_GET_USER_INFO_IMAGE_SUCCESS,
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
                CORE_GET_USER_INFO_IMAGE_FAILURE,
            ],
        },
    };
};
export const changeUserInfoById = (body, action = null, id = null) => {
    let jsonData = '';
    let url = `${CORE_API_ENDPOINT}/user/changemyinfo`
    if (id) {
        url = `${CORE_API_ENDPOINT}/user/${id}`
    }
    return {
        [CALL_API]: {
            endpoint: url,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CHANGE_USER_INFO_REQUEST,
                {
                    type: CORE_CHANGE_USER_INFO_SUCCESS,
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
                    },
                },
                CORE_CHANGE_USER_INFO_FAILURE,
            ],
        },
    };
};
export const changeUserImage = (body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/user/changemyprofileimage`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CHANGE_USER_PROFILE_REQUEST,
                {
                    type: CORE_CHANGE_USER_PROFILE_SUCCESS,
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
                    },
                },
                CORE_CHANGE_USER_PROFILE_FAILURE,
            ],
        },
    };
};
export const changeMenuFav = (body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/userfavmenu`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CHANGE_MENU_FAV_REQUEST,
                {
                    type: CORE_CHANGE_MENU_FAV_SUCCESS,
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
                    },
                },
                CORE_CHANGE_MENU_FAV_FAILURE,
            ],
        },
    };
};
export const loadTeam = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/team`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_TEAM_REQUEST,
                {
                    type: CORE_GET_TEAM_SUCCESS,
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
                CORE_GET_TEAM_FAILURE,
            ],
        },
    };
};
export const loadTeamById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/team/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_TEAM_BY_ID_REQUEST,
                {
                    type: CORE_GET_TEAM_BY_ID_SUCCESS,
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
                CORE_GET_TEAM_BY_ID_FAILURE,
            ],
        },
    };
};
export const loadUserInTeam = (id, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/team/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_USER_IN_TEAM_REQUEST,
                {
                    type: CORE_GET_USER_IN_TEAM_SUCCESS,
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
                    },
                },
                CORE_GET_USER_IN_TEAM_FAILURE,
            ],
        },
    };
};

//admin
export const adminCreateUser = (body, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/user`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_ADMIN_CREATE_USER_REQUEST,
                {
                    type: CORE_ADMIN_CREATE_USER_SUCCESS,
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
                    },
                },
                CORE_ADMIN_CREATE_USER_FAILURE,
            ],
        },
    };
};
