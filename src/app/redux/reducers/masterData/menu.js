import {
    CORE_LOAD_MENU_REQUEST,
    CORE_LOAD_MENU_SUCCESS,
    CORE_LOAD_MENU_FAILURE,

    CORE_LOAD_MENU_BY_ID_REQUEST,
    CORE_LOAD_MENU_BY_ID_SUCCESS,
    CORE_LOAD_MENU_BY_ID_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    menus: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_MENU_REQUEST:
                return state;
            case CORE_LOAD_MENU_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_MENU_FAILURE:
                return [];
            default:
                return state;
        }
    },
    menu: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_MENU_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_MENU_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_MENU_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
