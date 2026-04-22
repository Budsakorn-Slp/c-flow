import {
    CORE_LOAD_PURCHASE_PERSON_OPTION_REQUEST,
    CORE_LOAD_PURCHASE_PERSON_OPTION_SUCCESS,
    CORE_LOAD_PURCHASE_PERSON_OPTION_FAILURE,

    CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_REQUEST,
    CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_SUCCESS,
    CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_FAILURE,


} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    purchasePersons: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_PURCHASE_PERSON_OPTION_REQUEST:
                return state;
            case CORE_LOAD_PURCHASE_PERSON_OPTION_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_PURCHASE_PERSON_OPTION_FAILURE:
                return [];
            default:
                return state;
        }
    },
    purchasePerson: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_PURCHASE_PERSON_OPTION_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
