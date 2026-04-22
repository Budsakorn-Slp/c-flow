import { CALL_API } from 'Middlewares'
import {
    CORE_AUTH_VERIFY_REQUEST,
    CORE_AUTH_VERIFY_SUCCESS,
    CORE_AUTH_VERIFY_FAILURE,
    // CORE_AUTH_VERIFY_DEVICE_REQUEST,
    // CORE_AUTH_VERIFY_DEVICE_SUCCESS,
    // CORE_AUTH_VERIFY_DEVICE_FAILURE,
    // CORE_AUTH_VERIFY_PD_DEVICE_REQUEST,
    // CORE_AUTH_VERIFY_PD_DEVICE_SUCCESS,
    // CORE_AUTH_VERIFY_PD_DEVICE_FAILURE,
    AUTH_REQUEST_FORGOT_PASSWORD_REQUEST,
    AUTH_REQUEST_FORGOT_PASSWORD_SUCCESS,
    AUTH_REQUEST_FORGOT_PASSWORD_FAILURE
} from '../types'

import { CORE_API_ENDPOINT } from 'Lib'

import authManager from '../../business/authManager'

export const verify = (body, action) => {
    const { username, password } = body
    const data = {
        username: username,
        password: password
    }
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/auth/verify`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
            types: [
                CORE_AUTH_VERIFY_REQUEST,
                {
                    type: CORE_AUTH_VERIFY_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            if (json.result) {
                                const { user, token, expiresOn, expiresDate } = json.data
                                const { role } = user
                                let body = {
                                    token,
                                    expiresOn,
                                    expiresDate,
                                    user,
                                    role
                                }
                                authManager.setCookie({ data: body, result: json.result })
                            }
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_AUTH_VERIFY_FAILURE
            ]
        }
    }
}
// export const authDevice = (action, body) => {
//     return {
//         [CALL_API]: {
//             endpoint: `${CORE_API_ENDPOINT}/device`,
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify(body),
//             types: [
//                 CORE_AUTH_VERIFY_DEVICE_REQUEST,
//                 {
//                     type: CORE_AUTH_VERIFY_DEVICE_SUCCESS,
//                     payload(action, state, res) {
//                         return res.json().then((json) => {
//                             if (json.result) {
//                                 const { user, token, expiresOn, expiresDate } = json.data
//                                 const { role } = user
//                                 let body = {
//                                     token,
//                                     expiresOn,
//                                     expiresDate,
//                                     user,
//                                     role
//                                 }
//                                 authManager.setCookie({ data: body, result: json.result })
//                             }
//                             return json
//                         })
//                     },
//                     callBack() {
//                         if (typeof action === 'function') {
//                             action()
//                         }
//                     }
//                 },
//                 CORE_AUTH_VERIFY_DEVICE_FAILURE
//             ]
//         }
//     }
// }

// export const authPDDevice = (name, action) => {
//     let result = null
//     return {
//         [CALL_API]: {
//             endpoint: `${CORE_API_ENDPOINT}/device/auth/${name}`,
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             types: [
//                 CORE_AUTH_VERIFY_PD_DEVICE_REQUEST,
//                 {
//                     type: CORE_AUTH_VERIFY_PD_DEVICE_SUCCESS,
//                     payload(action, state, res) {
//                         return res.json().then((json) => {
//                             if (json.result) {
//                                 const {
//                                     device: { name, id },
//                                     token,
//                                     expiresOn,
//                                     expiresDate
//                                 } = json.data

//                                 let body = {
//                                     token,
//                                     expiresOn,
//                                     expiresDate,
//                                     name,
//                                     deviceId: id
//                                 }
//                                 authManager.setDeviceCookie({ data: body, result: json.result })
//                             }
//                             result = json
//                             return json
//                         })
//                     },
//                     callBack() {
//                         if (typeof action === 'function') {
//                             action(result)
//                         }
//                     }
//                 },
//                 CORE_AUTH_VERIFY_PD_DEVICE_FAILURE
//             ]
//         }
//     }
// }
export const authForgotPassword = (body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/auth/forgotpassword`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                AUTH_REQUEST_FORGOT_PASSWORD_REQUEST,
                {
                    type: AUTH_REQUEST_FORGOT_PASSWORD_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            if (json.result) {
                                const {
                                    device: { name, id },
                                    token,
                                    expiresOn,
                                    expiresDate
                                } = json.data

                                let body = {
                                    token,
                                    expiresOn,
                                    expiresDate,
                                    name,
                                    deviceId: id
                                }
                                authManager.setDeviceCookie({ data: body, result: json.result })
                            }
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
                AUTH_REQUEST_FORGOT_PASSWORD_FAILURE
            ]
        }
    }
}
