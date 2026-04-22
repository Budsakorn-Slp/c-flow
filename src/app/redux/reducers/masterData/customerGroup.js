import {
    CORE_LOAD_CUSTOMER_GROUP_REQUEST,
    CORE_LOAD_CUSTOMER_GROUP_SUCCESS,
    CORE_LOAD_CUSTOMER_GROUP_FAILURE,

    CORE_LOAD_CUSTOMER_GROUP_BY_ID_REQUEST,
    CORE_LOAD_CUSTOMER_GROUP_BY_ID_SUCCESS,
    CORE_LOAD_CUSTOMER_GROUP_BY_ID_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    customerGroups: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_CUSTOMER_GROUP_REQUEST:
                return state;
            case CORE_LOAD_CUSTOMER_GROUP_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_CUSTOMER_GROUP_FAILURE:
                return [];
            default:
                return state;
        }
    },
    //add
    canActionsCustomerGroups: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_CUSTOMER_GROUP_REQUEST:
                return state
            case CORE_LOAD_CUSTOMER_GROUP_SUCCESS:
                if (action.payload) {
                    const { canChange } = action.payload
                    if (canChange) {
                        return true
                    } else return false
                } else {
                    return false
                }
            case CORE_LOAD_CUSTOMER_GROUP_FAILURE:
                return false
            default:
                return state
        }
    },
    masterCustomerGroup: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_CUSTOMER_GROUP_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_CUSTOMER_GROUP_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_CUSTOMER_GROUP_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
