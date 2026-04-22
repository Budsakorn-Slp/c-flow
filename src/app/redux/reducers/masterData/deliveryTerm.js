import {
    CORE_LOAD_DELIVERY_TERM_REQUEST,
    CORE_LOAD_DELIVERY_TERM_SUCCESS,
    CORE_LOAD_DELIVERY_TERM_FAILURE,

    CORE_LOAD_DELIVERY_TERM_BY_ID_REQUEST,
    CORE_LOAD_DELIVERY_TERM_BY_ID_SUCCESS,
    CORE_LOAD_DELIVERY_TERM_BY_ID_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    deliveryTerms: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_DELIVERY_TERM_REQUEST:
                return state;
            case CORE_LOAD_DELIVERY_TERM_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_DELIVERY_TERM_FAILURE:
                return [];
            default:
                return state;
        }
    },
    canActionDeliveryTerms: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_DELIVERY_TERM_REQUEST:
                return state
            case CORE_LOAD_DELIVERY_TERM_SUCCESS:
                if (action.payload) {
                    const { canChange } = action.payload
                    if (canChange) {
                        return true
                    } else return false
                } else {
                    return false
                }
            case CORE_LOAD_DELIVERY_TERM_FAILURE:
                return false
            default:
                return state
        }
    },
    deliveryMasterTerm: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_DELIVERY_TERM_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_DELIVERY_TERM_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_DELIVERY_TERM_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
