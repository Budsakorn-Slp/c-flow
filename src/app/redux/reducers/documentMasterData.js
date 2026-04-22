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
    CORE_GET_MT_CURRENCY_FAILURE,
    REQUEST_STATE
} from '../types'
const requestState = REQUEST_STATE

export default {
    deliveryMode: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MT_DELIVERY_MODE_REQUEST:
                return state
            case CORE_GET_MT_DELIVERY_MODE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MT_DELIVERY_MODE_FAILURE:
                return []
            default:
                return state
        }
    },
    deliveryTerm: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MT_DELIVERY_TERM_REQUEST:
                return state
            case CORE_GET_MT_DELIVERY_TERM_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MT_DELIVERY_TERM_FAILURE:
                return []
            default:
                return state
        }
    },
    customerGroup: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MT_CUSTUMER_GROUP_REQUEST:
                return state
            case CORE_GET_MT_CUSTUMER_GROUP_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MT_CUSTUMER_GROUP_FAILURE:
                return []
            default:
                return state
        }
    },
    paymentTerm: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MT_PAYMENT_TERM_REQUEST:
                return state
            case CORE_GET_MT_PAYMENT_TERM_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MT_PAYMENT_TERM_FAILURE:
                return []
            default:
                return state
        }
    },
    country: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MT_COUNTRY_REQUEST:
                return state
            case CORE_GET_MT_COUNTRY_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MT_COUNTRY_FAILURE:
                return []
            default:
                return state
        }
    },
    currency: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MT_CURRENCY_REQUEST:
                return state
            case CORE_GET_MT_CURRENCY_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MT_CURRENCY_FAILURE:
                return []
            default:
                return state
        }
    }
}
