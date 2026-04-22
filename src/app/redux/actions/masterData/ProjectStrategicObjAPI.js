import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_REQUEST,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_SUCCESS,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_FAILURE,

    CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_REQUEST,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_SUCCESS,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_FAILURE,

    CORE_CREATE_PROJECT_STRATEGIG_OBJ_REQUEST,
    CORE_CREATE_PROJECT_STRATEGIG_OBJ_SUCCESS,
    CORE_CREATE_PROJECT_STRATEGIG_OBJ_FAILURE,

    CORE_UPDATE_PROJECT_STRATEGIG_OBJ_REQUEST,
    CORE_UPDATE_PROJECT_STRATEGIG_OBJ_SUCCESS,
    CORE_UPDATE_PROJECT_STRATEGIG_OBJ_FAILURE,

    CORE_DELETE_PROJECT_STRATEGIG_OBJ_REQUEST,
    CORE_DELETE_PROJECT_STRATEGIG_OBJ_SUCCESS,
    CORE_DELETE_PROJECT_STRATEGIG_OBJ_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllProjectStrategicObj= (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/projectStrategicObj`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PROJECT_STRATEGIG_OBJ_REQUEST,
                {
                    type: CORE_LOAD_PROJECT_STRATEGIG_OBJ_SUCCESS,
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
                CORE_LOAD_PROJECT_STRATEGIG_OBJ_FAILURE,
            ],
        },
    };
};


export const loadProjectStrategicObjById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/projectStrategicObj/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_SUCCESS,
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
                CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_FAILURE,
            ],
        },
    };
};

export const createProjectStrategicObj = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/projectStrategicObj`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_PROJECT_STRATEGIG_OBJ_REQUEST,
                {
                    type: CORE_CREATE_PROJECT_STRATEGIG_OBJ_SUCCESS,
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
                CORE_CREATE_PROJECT_STRATEGIG_OBJ_FAILURE,
            ],
        },
    };
};

export const updateProjectStrategicObj = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/projectStrategicObj/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_PROJECT_STRATEGIG_OBJ_REQUEST,
                {
                    type: CORE_UPDATE_PROJECT_STRATEGIG_OBJ_SUCCESS,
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
                CORE_UPDATE_PROJECT_STRATEGIG_OBJ_FAILURE,
            ],
        },
    };
};

export const deleteProjectStrategicObj= (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/projectStrategicObj/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_PROJECT_STRATEGIG_OBJ_REQUEST,
                {
                    type: CORE_DELETE_PROJECT_STRATEGIG_OBJ_SUCCESS,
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
                CORE_DELETE_PROJECT_STRATEGIG_OBJ_FAILURE,
            ],
        },
    };
};



