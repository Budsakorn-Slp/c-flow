import {
    CORE_GET_ALL_SOCIAL_REQUEST,
    CORE_GET_ALL_SOCIAL_SUCCESS,
    CORE_GET_ALL_SOCIAL_FAILURE,
    CORE_GET_USER_INFO_REQUEST,
    CORE_GET_USER_INFO_SUCCESS,
    CORE_GET_USER_INFO_FAILURE,
    CORE_GET_ALL_SOCIAL_ADMIN_REQUEST,
    CORE_GET_ALL_SOCIAL_ADMIN_SUCCESS,
    CORE_GET_ALL_SOCIAL_ADMIN_FAILURE,

    CORE_ADMIN_GET_SOCIAL_BY_ID_REQUEST,
    CORE_ADMIN_GET_SOCIAL_BY_ID_SUCCESS,
    CORE_ADMIN_GET_SOCIAL_BY_ID_FAILURE,


    REQUEST_STATE
} from '../types';
const requestState = REQUEST_STATE;

export default {
    user: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_USER_INFO_REQUEST:
                return state;
            case CORE_GET_USER_INFO_SUCCESS:
                if (action.payload && !Array.isArray(action.payload) && typeof action.payload === 'object') {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    }
                    return {};
                } else return {};
            case CORE_GET_USER_INFO_FAILURE:
                return {};
            default:
                return state;
        }
    },
    socials: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ALL_SOCIAL_REQUEST:
                return state;
            case CORE_GET_ALL_SOCIAL_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    }
                    return [];
                } else return [];
            case CORE_GET_ALL_SOCIAL_FAILURE:
                return [];
            default:
                return state;
        }
    },
    adminSocials: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ALL_SOCIAL_ADMIN_REQUEST:
                return state;
            case CORE_GET_ALL_SOCIAL_ADMIN_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    }
                    return [];
                } else return [];
            case CORE_GET_ALL_SOCIAL_ADMIN_FAILURE:
                return [];
            default:
                return state;
        }
    },
    socialByID: (state = requestState, action) => {
        switch (action.type) {
            case CORE_ADMIN_GET_SOCIAL_BY_ID_REQUEST:
                return state;
            case CORE_ADMIN_GET_SOCIAL_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    }
                    return [];
                } else return [];
            case CORE_ADMIN_GET_SOCIAL_BY_ID_FAILURE:
                return [];
            default:
                return state;
        }
    }
};
