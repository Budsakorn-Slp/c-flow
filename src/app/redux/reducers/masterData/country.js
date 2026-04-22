import {
    CORE_LOAD_COUNTRY_REQUEST,
    CORE_LOAD_COUNTRY_SUCCESS,
    CORE_LOAD_COUNTRY_FAILURE,

    CORE_LOAD_COUNTRY_BY_ID_REQUEST,
    CORE_LOAD_COUNTRY_BY_ID_SUCCESS,
    CORE_LOAD_COUNTRY_BY_ID_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    countrys: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_COUNTRY_REQUEST:
                return state;
            case CORE_LOAD_COUNTRY_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_COUNTRY_FAILURE:
                return [];
            default:
                return state;
        }
    },
    //add
    canActionCountrys: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_COUNTRY_REQUEST:
                return state
            case CORE_LOAD_COUNTRY_SUCCESS:
                if (action.payload) {
                    const { canChange } = action.payload
                    if (canChange) {
                        return true
                    } else return false
                } else {
                    return false
                }
            case CORE_LOAD_COUNTRY_FAILURE:
                return false
            default:
                return state
        }
    },
    masterCountry: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_COUNTRY_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_COUNTRY_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_COUNTRY_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
