import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_PROJECTS_REQUEST,
    CORE_LOAD_PROJECTS_SUCCESS,
    CORE_LOAD_PROJECTS_FAILURE,

    CORE_LOAD_PROJECTS_BY_ID_REQUEST,
    CORE_LOAD_PROJECTS_BY_ID_SUCCESS,
    CORE_LOAD_PROJECTS_BY_ID_FAILURE,

    CORE_CREATE_PROJECTS_REQUEST,
    CORE_CREATE_PROJECTS_SUCCESS,
    CORE_CREATE_PROJECTS_FAILURE,

    CORE_UPDATE_PROJECTS_REQUEST,
    CORE_UPDATE_PROJECTS_SUCCESS,
    CORE_UPDATE_PROJECTS_FAILURE,

    CORE_DELETE_PROJECTS_REQUEST,
    CORE_DELETE_PROJECTS_SUCCESS,
    CORE_DELETE_PROJECTS_FAILURE,

    CORE_PROJECT_MEMBER_ROLE_REQUEST,
    CORE_PROJECT_MEMBER_ROLE_SUCCESS,
    CORE_PROJECT_MEMBER_ROLE_FAILURE,

    CORE_PROJECT_STRATEGIC_REQUEST,
    CORE_PROJECT_STRATEGIC_SUCCESS,
    CORE_PROJECT_STRATEGIC_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllProjects = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/project`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PROJECTS_REQUEST,
                {
                    type: CORE_LOAD_PROJECTS_SUCCESS,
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
                CORE_LOAD_PROJECTS_FAILURE,
            ],
        },
    };
};


export const loadProjectsById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/project/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PROJECTS_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_PROJECTS_BY_ID_SUCCESS,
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
                CORE_LOAD_PROJECTS_BY_ID_FAILURE,
            ],
        },
    };
};

export const createProjects = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/project`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PROJECTS_REQUEST,
                {
                    type: CORE_CREATE_PROJECTS_SUCCESS,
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
                CORE_CREATE_PROJECTS_FAILURE,
            ],
        },
    };
};

export const updateProject = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/project/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_PROJECTS_REQUEST,
                {
                    type: CORE_UPDATE_PROJECTS_SUCCESS,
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
                CORE_UPDATE_PROJECTS_FAILURE,
            ],
        },
    };
};

export const deleteProjects = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/project/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_PROJECTS_REQUEST,
                {
                    type: CORE_DELETE_PROJECTS_SUCCESS,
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
                CORE_DELETE_PROJECTS_FAILURE,
            ],
        },
    };
};
export const callProjectMemberRole = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/projectMemberRole`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_PROJECT_MEMBER_ROLE_REQUEST,
                {
                    type: CORE_PROJECT_MEMBER_ROLE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_PROJECT_MEMBER_ROLE_FAILURE
            ]
        }
    }
}
export const callProjectStrategicObj = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/projectStrategicObj`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_PROJECT_STRATEGIC_REQUEST,
                {
                    type: CORE_PROJECT_STRATEGIC_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_PROJECT_STRATEGIC_FAILURE
            ]
        }
    }
}



