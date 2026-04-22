import { getDataArea } from '../../../lib'
import { REQUEST_STATE } from '../types'
export function deliveryModeList(state) {
    let area = getDataArea()
    let deliveryMode = []
    if (state.deliveryMode !== REQUEST_STATE && area) {
        deliveryMode = state.deliveryMode.filter((val) => val.other1.toLowerCase() === area.toLowerCase())
    } else {
        deliveryMode = state.deliveryMode
    }
    return deliveryMode
}

export function deliveryTermList(state) {
    let area = getDataArea()
    let deliveryTerm = []
    if (state.deliveryTerm !== REQUEST_STATE && area) {
        deliveryTerm = state.deliveryTerm.filter((val) => val.other1.toLowerCase() === area.toLowerCase())
    } else {
        deliveryTerm = state.deliveryTerm
    }
    return deliveryTerm
}

export function customerGroupList(state) {
    return state.customerGroup
}

export function paymentTermList(state) {
    return state.paymentTerm
}

export function countryList(state) {
    return state.country
}

export function currencyList(state) {
    return state.currency
}
