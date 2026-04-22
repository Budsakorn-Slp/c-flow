import {
    CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_REQUEST,
    CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_SUCCESS,
    CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_FAILURE,

    CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_REQUEST,
    CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_SUCCESS,
    CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    approveFlows: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_REQUEST:
                return state;
            case CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_ALL_APPROVE_FLOW_DOCUMENT_FAILURE:
                return [];
            default:
                return state;
        }
    },
    approveFlow: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_APPROVE_FLOW_DOCUMENT_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
