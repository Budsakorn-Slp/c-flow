import {
    CORE_GET_USERS_REQUEST,
    CORE_GET_USERS_SUCCESS,
    CORE_GET_USERS_FAILURE,
    CORE_GET_USER_INFO_REQUEST,
    CORE_GET_USER_INFO_SUCCESS,
    CORE_GET_USER_INFO_FAILURE,
    CORE_GET_TEAM_REQUEST,
    CORE_GET_TEAM_SUCCESS,
    CORE_GET_TEAM_FAILURE,
    CORE_GET_TEAM_BY_ID_REQUEST,
    CORE_GET_TEAM_BY_ID_SUCCESS,
    CORE_GET_TEAM_BY_ID_FAILURE,
    CORE_GET_USER_IN_TEAM_REQUEST,
    CORE_GET_USER_IN_TEAM_SUCCESS,
    CORE_GET_USER_IN_TEAM_FAILURE,
    CORE_GET_USER_MENU_BY_ID_REQUEST,
    CORE_GET_USER_MENU_BY_ID_SUCCESS,
    CORE_GET_USER_MENU_BY_ID_FAILURE,
    CORE_LOAD_ALL_USER_WITH_INFO_REQUEST,
    CORE_LOAD_ALL_USER_WITH_INFO_SUCCESS,
    CORE_LOAD_ALL_USER_WITH_INFO_FAILURE,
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
    allUser: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_USERS_REQUEST:
            case CORE_LOAD_ALL_USER_WITH_INFO_REQUEST:
                return state;
            case CORE_GET_USERS_SUCCESS:
            case CORE_LOAD_ALL_USER_WITH_INFO_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    }
                    return [];
                } else return [];
            case CORE_GET_USERS_FAILURE:
            case CORE_LOAD_ALL_USER_WITH_INFO_FAILURE:
                return [];
            default:
                return state;
        }
    },
    canActionsUser: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_USERS_REQUEST:
                return state;
            case CORE_GET_USERS_SUCCESS:
                if (action.payload) {
                    const { canChange } = action.payload;
                    if (canChange) {
                        return true;
                    }
                    return false;
                } else return false;
            case CORE_GET_USERS_FAILURE:
                return false;
            default:
                return state;
        }
    },
    userMenu: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_USER_MENU_BY_ID_REQUEST:
                return state;
            case CORE_GET_USER_MENU_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    }
                    return [];
                } else return [];
            case CORE_GET_USER_MENU_BY_ID_FAILURE:
                return [];
            default:
                return state;
        }
    },
    teams: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_TEAM_REQUEST:
                return state;
            case CORE_GET_TEAM_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    }
                    return [];
                } else return [];
            case CORE_GET_TEAM_FAILURE:
                return [];
            default:
                return state;
        }
    },
    team: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_TEAM_BY_ID_REQUEST:
                return state;
            case CORE_GET_TEAM_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    }
                    return {};
                } else return {};
            case CORE_GET_TEAM_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
    userInTeam: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_USER_IN_TEAM_REQUEST:
                return state;
            case CORE_GET_USER_IN_TEAM_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    }
                    return [];
                } else return [];
            case CORE_GET_USER_IN_TEAM_FAILURE:
                return [];
            default:
                return state;
        }
    }
};
