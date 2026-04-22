import { CALL_API } from 'Middlewares'
import {
    CORE_LOAD_INTEGRATION_INFO_REQUEST,
    CORE_LOAD_INTEGRATION_INFO_SUCCESS,
    CORE_LOAD_INTEGRATION_INFO_FAILURE,

    CORE_UPDATE_INTEGRATION_INFO_REQUEST,
    CORE_UPDATE_INTEGRATION_INFO_SUCCESS,
    CORE_UPDATE_INTEGRATION_INFO_FAILURE,

    CORE_CHECK_CONNECT_O365_REQUEST,
    CORE_CHECK_CONNECT_O365_SUCCESS,
    CORE_CHECK_CONNECT_O365_FAILURE,

    CORE_CHECK_CONNECT_AX_REQUEST,
    CORE_CHECK_CONNECT_AX_SUCCESS,
    CORE_CHECK_CONNECT_AX_FAILURE,

} from '../../types'

import { CORE_API_ENDPOINT } from 'Lib'

export const loadIntegrationInfo = (action = null) => {
    let body = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/integration`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_LOAD_INTEGRATION_INFO_REQUEST,
                {
                    type: CORE_LOAD_INTEGRATION_INFO_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            body = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(body)
                        }
                    }
                },
                CORE_LOAD_INTEGRATION_INFO_FAILURE
            ]
        }
    }
}

export const updateIntegrationInfo = (body, action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/integration`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_INTEGRATION_INFO_REQUEST,
                {
                    type: CORE_UPDATE_INTEGRATION_INFO_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_UPDATE_INTEGRATION_INFO_FAILURE
            ]
        }
    }
}

export const checkConnectO365 = (action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/integration/syncO365`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_CHECK_CONNECT_O365_REQUEST,
                {
                    type: CORE_CHECK_CONNECT_O365_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_CHECK_CONNECT_O365_FAILURE
            ]
        }
    }
}

export const checkConnectAX = (action = null) => {
    let jsonData = ''
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/integration/syncAx`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_CHECK_CONNECT_AX_REQUEST,
                {
                    type: CORE_CHECK_CONNECT_AX_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData)
                        }
                    }
                },
                CORE_CHECK_CONNECT_AX_FAILURE
            ]
        }
    }
}