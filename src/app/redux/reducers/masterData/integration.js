import {
    CORE_LOAD_INTEGRATION_INFO_REQUEST,
    CORE_LOAD_INTEGRATION_INFO_SUCCESS,
    CORE_LOAD_INTEGRATION_INFO_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    integration: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_INTEGRATION_INFO_REQUEST:
                return state;
            case CORE_LOAD_INTEGRATION_INFO_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_INTEGRATION_INFO_FAILURE:
                return [];
            default:
                return state;
        }
    }
};
