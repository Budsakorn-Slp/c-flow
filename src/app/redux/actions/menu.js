import { CALL_API } from 'Middlewares'
import {
    CORE_GET_ALL_MENU_REQUEST,
    CORE_GET_ALL_MENU_SUCCESS,
    CORE_GET_ALL_MENU_FAILURE,
    CORE_GET_ALL_MENU_DEFAULT_REQUEST,
    CORE_GET_ALL_MENU_DEFAULT_SUCCESS,
    CORE_GET_ALL_MENU_DEFAULT_FAILURE,
    CORE_GET_MASTER_PAGE_REQUEST,
    CORE_GET_MASTER_PAGE_SUCCESS,
    CORE_GET_MASTER_PAGE_FAILURE,
    CORE_GET_OTHER_LINK_REQUEST,
    CORE_GET_OTHER_LINK_SUCCESS,
    CORE_GET_OTHER_LINK_FAILURE
} from '../types'

import { CORE_API_ENDPOINT } from 'Lib'

export const getAllMenu = () => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menu`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ALL_MENU_REQUEST,
                {
                    type: CORE_GET_ALL_MENU_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            // action();
                        }
                    }
                },
                CORE_GET_ALL_MENU_FAILURE
            ]
        }
    }
}
export const getMenuDefault = () => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/menudefault`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ALL_MENU_DEFAULT_REQUEST,
                {
                    type: CORE_GET_ALL_MENU_DEFAULT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            // action();
                        }
                    }
                },
                CORE_GET_ALL_MENU_DEFAULT_FAILURE
            ]
        }
    }
}
export const getMasterPage = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/service/masterpage`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MASTER_PAGE_REQUEST,
                {
                    type: CORE_GET_MASTER_PAGE_SUCCESS,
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
                CORE_GET_MASTER_PAGE_FAILURE
            ]
        }
    }
}
export const getLinkOtherApp = (action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/linkOtherApp`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_OTHER_LINK_REQUEST,
                {
                    type: CORE_GET_OTHER_LINK_SUCCESS,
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
                CORE_GET_OTHER_LINK_FAILURE
            ]
        }
    }
}
