import {
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_REQUEST,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_SUCCESS,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_FAILURE,

    CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_REQUEST,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_SUCCESS,
    CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_FAILURE,
    REQUEST_STATE
} from '../../types';

const requestState = REQUEST_STATE;

export default {
    projectStrategicObjs: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_PROJECT_STRATEGIG_OBJ_REQUEST:
                return state;
            case CORE_LOAD_PROJECT_STRATEGIG_OBJ_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }              
            case CORE_LOAD_PROJECT_STRATEGIG_OBJ_FAILURE:
                return [];
            default:
                return state;
        }
    },
    projectStrategicObj: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_PROJECT_STRATEGIG_OBJ_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
