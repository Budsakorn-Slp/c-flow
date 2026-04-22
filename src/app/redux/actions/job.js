import { CALL_API } from 'Middlewares';
import {
    CORE_GET_ALL_JOB_REQUEST,
    CORE_GET_ALL_JOB_SUCCESS,
    CORE_GET_ALL_JOB_FAILURE,
    CORE_GET_JOB_BY_ID_REQUEST,
    CORE_GET_JOB_BY_ID_SUCCESS,
    CORE_GET_JOB_BY_ID_FAILURE,
    CORE_CREATE_JOB_REQUEST,
    CORE_CREATE_JOB_SUCCESS,
    CORE_CREATE_JOB_FAILURE,
    CORE_UPDATE_JOB_REQUEST,
    CORE_UPDATE_JOB_SUCCESS,
    CORE_UPDATE_JOB_FAILURE,
    CORE_DELETE_JOB_REQUEST,
    CORE_DELETE_JOB_SUCCESS,
    CORE_DELETE_JOB_FAILURE
} from '../types';
import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllJob = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/Job`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ALL_JOB_REQUEST,
                {
                    type: CORE_GET_ALL_JOB_SUCCESS,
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
                CORE_GET_ALL_JOB_FAILURE
            ]
        }
    };
};
export const loadJobById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/Job/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_JOB_BY_ID_REQUEST,
                {
                    type: CORE_GET_JOB_BY_ID_SUCCESS,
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
                CORE_GET_JOB_BY_ID_FAILURE
            ]
        }
    };
};
export const createJob = (body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/job`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_JOB_REQUEST,
                {
                    type: CORE_CREATE_JOB_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result);
                        }
                    }
                },
                CORE_CREATE_JOB_FAILURE
            ]
        }
    };
};
export const updateJob = (id, body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/job/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_JOB_REQUEST,
                {
                    type: CORE_UPDATE_JOB_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result);
                        }
                    }
                },
                CORE_UPDATE_JOB_FAILURE
            ]
        }
    };
};
export const deleteJob = (id, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/job/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DELETE_JOB_REQUEST,
                {
                    type: CORE_DELETE_JOB_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json;
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result);
                        }
                    }
                },
                CORE_DELETE_JOB_FAILURE
            ]
        }
    };
};
