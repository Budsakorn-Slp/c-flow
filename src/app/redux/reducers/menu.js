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
    CORE_GET_OTHER_LINK_FAILURE,
    REQUEST_STATE
} from '../types'
const requestState = REQUEST_STATE

export default {
    manus: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ALL_MENU_REQUEST:
                return state
            case CORE_GET_ALL_MENU_SUCCESS:
                if (action.payload && !Array.isArray(action.payload) && typeof action.payload === 'object') {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return {}
                } else return {}
            case CORE_GET_ALL_MENU_FAILURE:
                return {}
            default:
                return state
        }
    },
    defualtMenu: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ALL_MENU_DEFAULT_REQUEST:
                return state
            case CORE_GET_ALL_MENU_DEFAULT_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_ALL_MENU_DEFAULT_FAILURE:
                return []
            default:
                return state
        }
    },
    masterPageData: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MASTER_PAGE_REQUEST:
                return state
            case CORE_GET_MASTER_PAGE_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload
                    if (result && data) {
                        return data
                    }
                    return {}
                } else return {}
            case CORE_GET_MASTER_PAGE_FAILURE:
                return {}
            default:
                return state
        }
    },
    otherLink: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_OTHER_LINK_REQUEST:
                return state
            case CORE_GET_OTHER_LINK_SUCCESS:
                if (action.payload && !Array.isArray(action.payload) && typeof action.payload === 'object') {
                    console.log('action.payload', action.payload)
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return {}
                } else return {}
            case CORE_GET_OTHER_LINK_FAILURE:
                return {}
            default:
                return state
        }
    }
}
