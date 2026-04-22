import { CALL_API } from 'Middlewares';
import {
    CORE_GET_ALL_DEVICE_REQUEST,
    CORE_GET_ALL_DEVICE_SUCCESS,
    CORE_GET_ALL_DEVICE_FAILURE,
    CORE_GET_DEVICE_REQUEST,
    CORE_GET_DEVICE_SUCCESS,
    CORE_GET_DEVICE_FAILURE,
    CORE_GET_DEVICE_INFO_REQUEST,
    CORE_GET_DEVICE_INFO_SUCCESS,
    CORE_GET_DEVICE_INFO_FAILURE,
    CORE_USER_CHECKIN_REQUEST,
    CORE_USER_CHECKIN_SUCCESS,
    CORE_USER_CHECKIN_FAILURE,
    CORE_USER_CHECKOUT_REQUEST,
    CORE_USER_CHECKOUT_SUCCESS,
    CORE_USER_CHECKOUT_FAILURE,
    CORE_GET_DETAIL_TASKLIST_REQUEST,
    CORE_GET_DETAIL_TASKLIST_SUCCESS,
    CORE_GET_DETAIL_TASKLIST_FAILURE,
    CORE_START_JOB_REQUEST,
    CORE_START_JOB_SUCCESS,
    CORE_START_JOB_FAILURE,
    CORE_END_JOB_REQUEST,
    CORE_END_JOB_SUCCESS,
    CORE_END_JOB_FAILURE,
    CORE_CREATE_DEVICE_REQUEST,
    CORE_CREATE_DEVICE_SUCCESS,
    CORE_CREATE_DEVICE_FAILURE,
    CORE_UPDATE_DEVICE_REQUEST,
    CORE_UPDATE_DEVICE_SUCCESS,
    CORE_UPDATE_DEVICE_FAILURE,
} from '../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const getAllDevice = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_ALL_DEVICE_REQUEST,
                {
                    type: CORE_GET_ALL_DEVICE_SUCCESS,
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
                CORE_GET_ALL_DEVICE_FAILURE,
            ],
        },
    };
};

export const createDevice = (body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_DEVICE_REQUEST,
                {
                    type: CORE_CREATE_DEVICE_SUCCESS,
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
                    },
                },
                CORE_CREATE_DEVICE_FAILURE,
            ],
        },
    };
};

export const updateDevice = (id, body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_DEVICE_REQUEST,
                {
                    type: CORE_UPDATE_DEVICE_SUCCESS,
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
                    },
                },
                CORE_UPDATE_DEVICE_FAILURE,
            ],
        },
    };
};
export const getDeviceById = (id) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_DEVICE_REQUEST,
                {
                    type: CORE_GET_DEVICE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                },
                CORE_GET_DEVICE_FAILURE,
            ],
        },
    };
};
export const getDeviceInfo = (id) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/info/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_DEVICE_INFO_REQUEST,
                {
                    type: CORE_GET_DEVICE_INFO_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                },
                CORE_GET_DEVICE_INFO_FAILURE,
            ],
        },
    };
};
export const userCheckin = (id, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/checkin/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_USER_CHECKIN_REQUEST,
                {
                    type: CORE_USER_CHECKIN_SUCCESS,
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
                    },
                },
                CORE_USER_CHECKIN_FAILURE,
            ],
        },
    };
};
export const userCheckout = (id, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/checkout/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_USER_CHECKOUT_REQUEST,
                {
                    type: CORE_USER_CHECKOUT_SUCCESS,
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
                    },
                },
                CORE_USER_CHECKOUT_FAILURE,
            ],
        },
    };
};
export const getTaskListDetail = (data) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/tasklist/${data.prodId}/${data.jobId}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_DETAIL_TASKLIST_REQUEST,
                {
                    type: CORE_GET_DETAIL_TASKLIST_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                },
                CORE_GET_DETAIL_TASKLIST_FAILURE,
            ],
        },
    };
};
export const startJob = (id, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/startjob/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_START_JOB_REQUEST,
                {
                    type: CORE_START_JOB_SUCCESS,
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
                    },
                },
                CORE_START_JOB_FAILURE,
            ],
        },
    };
};
export const endJob = (id, body, action) => {
    let result = null;
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/endjob/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_END_JOB_REQUEST,
                {
                    type: CORE_END_JOB_SUCCESS,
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
                    },
                },
                CORE_END_JOB_FAILURE,
            ],
        },
    };
};
