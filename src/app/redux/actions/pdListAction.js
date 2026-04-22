import { CALL_API } from 'Middlewares';
import {
    CORE_GET_ALL_PD_LIST_REQUEST,
    CORE_GET_ALL_PD_LIST_SUCCESS,
    CORE_GET_ALL_PD_LIST_FAILURE,
    CORE_POST_PRINT_REQUEST,
    CORE_POST_PRINT_SUCCESS,
    CORE_POST_PRINT_FAILURE,
    CORE_GET_ALL_PD_AX_LIST_REQUEST,
    CORE_GET_ALL_PD_AX_LIST_SUCCESS,
    CORE_GET_ALL_PD_AX_LIST_FAILURE,
    CORE_SEND_PD_TO_AX_REQUEST,
    CORE_SEND_PD_TO_AX_SUCCESS,
    CORE_SEND_PD_TO_AX_FAILURE,
} from '../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const getAllPdAxLists = (action = null) => {
    let url = `${CORE_API_ENDPOINT}/device/waitingSendtoAX/list`;
    console.log('url', url);
    return {
        [CALL_API]: {
            endpoint: url,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_ALL_PD_AX_LIST_REQUEST,
                {
                    type: CORE_GET_ALL_PD_AX_LIST_SUCCESS,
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
                    CORE_GET_ALL_PD_AX_LIST_FAILURE,
                },
            ],
        },
    };
};
export const getAllPDList = (action = null) => {
    let url = `${CORE_API_ENDPOINT}/device/print/list`;
    console.log('url', url);
    return {
        [CALL_API]: {
            endpoint: url,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_GET_ALL_PD_LIST_REQUEST,
                {
                    type: CORE_GET_ALL_PD_LIST_SUCCESS,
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
                    CORE_GET_ALL_PD_LIST_FAILURE,
                },
            ],
        },
    };
};

export const getPrintDetail = (id, action = null) => {
    let jsonData = '';
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/print/${id}`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
            types: [
                CORE_POST_PRINT_REQUEST,
                {
                    type: CORE_POST_PRINT_SUCCESS,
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
                CORE_POST_PRINT_FAILURE,
            ],
        },
    };
};

export const sendPdToAx = (body, action) => {
    let result = null;
    let setBody = {
        ids: body,
    };
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/device/sendtoax`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(setBody),
            types: [
                CORE_SEND_PD_TO_AX_REQUEST,
                {
                    type: CORE_SEND_PD_TO_AX_SUCCESS,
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
                CORE_SEND_PD_TO_AX_FAILURE,
            ],
        },
    };
};
