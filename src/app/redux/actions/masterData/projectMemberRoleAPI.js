import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_PROJECT_MEMBER_ROLE_REQUEST,
    CORE_LOAD_PROJECT_MEMBER_ROLE_SUCCESS,
    CORE_LOAD_PROJECT_MEMBER_ROLE_FAILURE,

    CORE_LOAD_PROJECT_MEMBER_ROLE_BY_ID_REQUEST,
    CORE_LOAD_PROJECT_MEMBER_ROLE_BY_ID_SUCCESS,
    CORE_LOAD_PROJECT_MEMBER_ROLE_BY_ID_FAILURE,

    CORE_CREATE_PROJECT_MEMBER_ROLE_REQUEST,
    CORE_CREATE_PROJECT_MEMBER_ROLE_SUCCESS,
    CORE_CREATE_PROJECT_MEMBER_ROLE_FAILURE,

    CORE_UPDATE_PROJECT_MEMBER_ROLE_REQUEST,
    CORE_UPDATE_PROJECT_MEMBER_ROLE_SUCCESS,
    CORE_UPDATE_PROJECT_MEMBER_ROLE_FAILURE,

    CORE_DELETE_PROJECT_MEMBER_ROLE_REQUEST,
    CORE_DELETE_PROJECT_MEMBER_ROLE_SUCCESS,
    CORE_DELETE_PROJECT_MEMBER_ROLE_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllProjectMemberRole = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/projectMemberRole`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PROJECT_MEMBER_ROLE_REQUEST,
                {
                    type: CORE_LOAD_PROJECT_MEMBER_ROLE_SUCCESS,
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
                CORE_LOAD_PROJECT_MEMBER_ROLE_FAILURE,
            ],
        },
    };
};


export const loadProjectMemberRoleById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/projectMemberRole/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PROJECT_MEMBER_ROLE_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_PROJECT_MEMBER_ROLE_BY_ID_SUCCESS,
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
                CORE_LOAD_PROJECT_MEMBER_ROLE_BY_ID_FAILURE,
            ],
        },
    };
};

export const createProjectMemberRole = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/projectMemberRole`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PROJECT_MEMBER_ROLE_REQUEST,
                {
                    type: CORE_CREATE_PROJECT_MEMBER_ROLE_SUCCESS,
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
                CORE_CREATE_PROJECT_MEMBER_ROLE_FAILURE,
            ],
        },
    };
};

export const updateProjectMemberRole = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/projectMemberRole/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_PROJECT_MEMBER_ROLE_REQUEST,
                {
                    type: CORE_UPDATE_PROJECT_MEMBER_ROLE_SUCCESS,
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
                CORE_UPDATE_PROJECT_MEMBER_ROLE_FAILURE,
            ],
        },
    };
};

export const deleteProjectMemberRole = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/projectMemberRole/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_PROJECT_MEMBER_ROLE_REQUEST,
                {
                    type: CORE_DELETE_PROJECT_MEMBER_ROLE_SUCCESS,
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
                CORE_DELETE_PROJECT_MEMBER_ROLE_FAILURE,
            ],
        },
    };
};



