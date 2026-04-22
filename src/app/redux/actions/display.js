import { CALL_API } from 'Middlewares';
import {
    CORE_CREATE_REGISTER_DAPLAYS_REQUEST,
    CORE_CREATE_REGISTER_DAPLAYS_SUCCESS,
    CORE_CREATE_REGISTER_DAPLAYS_FAILURE,
    CORE_ACTIVE_DISPLAYS_REQUEST,
    CORE_ACTIVE_DISPLAYS_SUCCESS,
    CORE_ACTIVE_DISPLAYS_FAILURE,
    CORE_GET_ALL_TABLE_REQUEST,
    CORE_GET_ALL_TABLE_SUCCESS,
    CORE_GET_ALL_TABLE_FAILURE,
    CORE_GET_TABLE_BY_ID_REQUEST,
    CORE_GET_TABLE_BY_ID_SUCCESS,
    CORE_GET_TABLE_BY_ID_FAILURE,
    CORE_MANAGER_VERIFY_REQUEST,
    CORE_MANAGER_VERIFY_SUCCESS,
    CORE_MANAGER_VERIFY_FAILURE,
    CORE_TASK_ON_JOB_REQUEST,
    CORE_TASK_ON_JOB_SUCCESS,
    CORE_TASK_ON_JOB_FAILURE,
    CORE_SET_WORKER_REQUEST,
    CORE_SET_WORKER_SUCCESS,
    CORE_SET_WORKER_FAILURE,
    CORE_REPORT_AS_FINISHED_DATAS_REQUEST,
    CORE_REPORT_AS_FINISHED_DATAS_SUCCESS,
    CORE_REPORT_AS_FINISHED_DATAS_FAILURE,
} from '../types';

import { CORE_API_ENDPOINT } from 'Lib';

import authManager from '../../business/authManager';

export const registerDisplay = (body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_REGISTER_DAPLAYS_REQUEST,
                {
                    type: CORE_CREATE_REGISTER_DAPLAYS_SUCCESS,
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
                CORE_CREATE_REGISTER_DAPLAYS_FAILURE,
            ],
        },
    };
};

export const activeDisplay = (body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/active`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_ACTIVE_DISPLAYS_REQUEST,
                {
                    type: CORE_ACTIVE_DISPLAYS_SUCCESS,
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
                CORE_ACTIVE_DISPLAYS_FAILURE,
            ],
        },
    };
};

export const getAllTable = (action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            // body: JSON.stringify(body),
            types: [
                CORE_GET_ALL_TABLE_REQUEST,
                {
                    type: CORE_GET_ALL_TABLE_SUCCESS,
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
                CORE_GET_ALL_TABLE_FAILURE,
            ],
        },
    };
};

export const getTableByName = (name, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/${name}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            // body: JSON.stringify(body),
            types: [
                CORE_GET_TABLE_BY_ID_REQUEST,
                {
                    type: CORE_GET_TABLE_BY_ID_SUCCESS,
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
                CORE_GET_TABLE_BY_ID_FAILURE,
            ],
        },
    };
};

export const managerVerify = (empId, action, mode = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/auth/manager/${empId}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // body: JSON.stringify(body),
            types: [
                CORE_MANAGER_VERIFY_REQUEST,
                {
                    type: CORE_MANAGER_VERIFY_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json;
                            console.log('resJson', json);
                            if (json.result && json.data.result !== false) {
                                const { user, token, expiresOn, expiresDate } = json.data.data;
                                // const { role, roleDatas, roleIds } = user
                                let body = {
                                    token,
                                    expiresOn,
                                    expiresDate,
                                    user,
                                    // role,
                                    // roleDatas,
                                    // roleIds,
                                };
                                if (mode !== 'verify') {
                                    authManager.setCookieEmp({ data: body, result: json.result });
                                }
                            }
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    },
                },
                CORE_MANAGER_VERIFY_FAILURE,
            ],
        },
    };
};

export const getDataPDSFromAX = (body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/getpds`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_TASK_ON_JOB_REQUEST,
                {
                    type: CORE_TASK_ON_JOB_SUCCESS,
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
                CORE_TASK_ON_JOB_FAILURE,
            ],
        },
    };
};

export const getItemInfo = (id, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/iteminfo/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            // body: JSON.stringify(body),
            types: [
                CORE_TASK_ON_JOB_REQUEST,
                {
                    type: CORE_TASK_ON_JOB_SUCCESS,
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
                CORE_TASK_ON_JOB_FAILURE,
            ],
        },
    };
};

export const setDataWorker = (id, body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/setworker/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_SET_WORKER_REQUEST,
                {
                    type: CORE_SET_WORKER_SUCCESS,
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
                CORE_SET_WORKER_FAILURE,
            ],
        },
    };
};

export const setStartTime = (id, body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/setstart/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_TASK_ON_JOB_REQUEST,
                {
                    type: CORE_TASK_ON_JOB_SUCCESS,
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
                CORE_TASK_ON_JOB_FAILURE,
            ],
        },
    };
};

export const setEndTime = (id, body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/setend/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_TASK_ON_JOB_REQUEST,
                {
                    type: CORE_TASK_ON_JOB_SUCCESS,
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
                CORE_TASK_ON_JOB_FAILURE,
            ],
        },
    };
};

export const reportAsFinishData = (id, body, action) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/display/reportasfinished/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_REPORT_AS_FINISHED_DATAS_REQUEST,
                {
                    type: CORE_REPORT_AS_FINISHED_DATAS_SUCCESS,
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
                CORE_REPORT_AS_FINISHED_DATAS_FAILURE,
            ],
        },
    };
};
