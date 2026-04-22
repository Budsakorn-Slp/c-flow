import { CALL_API } from 'Middlewares'
import {
    CORE_GET_MT_DELIVERY_MODE_REQUEST,
    CORE_GET_MT_DELIVERY_MODE_SUCCESS,
    CORE_GET_MT_DELIVERY_MODE_FAILURE,
    CORE_GET_MT_DELIVERY_TERM_REQUEST,
    CORE_GET_MT_DELIVERY_TERM_SUCCESS,
    CORE_GET_MT_DELIVERY_TERM_FAILURE,
    CORE_GET_MT_CUSTUMER_GROUP_REQUEST,
    CORE_GET_MT_CUSTUMER_GROUP_SUCCESS,
    CORE_GET_MT_CUSTUMER_GROUP_FAILURE,
    CORE_GET_MT_PAYMENT_TERM_REQUEST,
    CORE_GET_MT_PAYMENT_TERM_SUCCESS,
    CORE_GET_MT_PAYMENT_TERM_FAILURE,
    CORE_GET_MT_COUNTRY_REQUEST,
    CORE_GET_MT_COUNTRY_SUCCESS,
    CORE_GET_MT_COUNTRY_FAILURE,
    CORE_GET_MT_CURRENCY_REQUEST,
    CORE_GET_MT_CURRENCY_SUCCESS,
    CORE_GET_MT_CURRENCY_FAILURE
} from '../types'

import { CORE_API_ENDPOINT } from 'Lib'

export const getMasterDeliveryMode = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/deliveryMode`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MT_DELIVERY_MODE_REQUEST,
                {
                    type: CORE_GET_MT_DELIVERY_MODE_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_GET_MT_DELIVERY_MODE_FAILURE
            ]
        }
    }
}
export const getMasterDeliveryTerm = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/deliveryTerm`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MT_DELIVERY_TERM_REQUEST,
                {
                    type: CORE_GET_MT_DELIVERY_TERM_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_GET_MT_DELIVERY_TERM_FAILURE
            ]
        }
    }
}
export const getMasterCustomerGroup = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/customerGroup`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MT_CUSTUMER_GROUP_REQUEST,
                {
                    type: CORE_GET_MT_CUSTUMER_GROUP_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_GET_MT_CUSTUMER_GROUP_FAILURE
            ]
        }
    }
}
export const getMasterPaymentTerm = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/paymentTerm`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MT_PAYMENT_TERM_REQUEST,
                {
                    type: CORE_GET_MT_PAYMENT_TERM_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_GET_MT_PAYMENT_TERM_FAILURE
            ]
        }
    }
}
export const getMasterCountry = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/country`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MT_COUNTRY_REQUEST,
                {
                    type: CORE_GET_MT_COUNTRY_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_GET_MT_COUNTRY_FAILURE
            ]
        }
    }
}
export const getMasterCurrency = (action) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/master/currency`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_MT_CURRENCY_REQUEST,
                {
                    type: CORE_GET_MT_CURRENCY_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action()
                        }
                    }
                },
                CORE_GET_MT_CURRENCY_FAILURE
            ]
        }
    }
}
