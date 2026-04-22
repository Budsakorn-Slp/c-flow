import {
    CORE_GET_ALL_JOB_REQUEST,
    CORE_GET_ALL_JOB_SUCCESS,
    CORE_GET_ALL_JOB_FAILURE,
    CORE_GET_JOB_BY_ID_REQUEST,
    CORE_GET_JOB_BY_ID_SUCCESS,
    CORE_GET_JOB_BY_ID_FAILURE,
    CORE_GET_USER_INFO_REQUEST,
    CORE_GET_USER_INFO_SUCCESS,
    CORE_GET_USER_INFO_FAILURE,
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
    jobs: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ALL_JOB_REQUEST:
                return state;
            case CORE_GET_ALL_JOB_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    }
                    return [];
                } else return [];
            case CORE_GET_ALL_JOB_FAILURE:
                return [];
            default:
                return state;
        }
    },
    job: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_JOB_BY_ID_REQUEST:
                return state;
            case CORE_GET_JOB_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    }
                    return [];
                } else return {};
            case CORE_GET_JOB_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
