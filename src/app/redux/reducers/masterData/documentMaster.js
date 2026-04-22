import {
    CORE_LOAD_ALL_DOCUMENT_CODE_REQUEST,
    CORE_LOAD_ALL_DOCUMENT_CODE_SUCCESS,
    CORE_LOAD_ALL_DOCUMENT_CODE_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    allDocumentCode: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_ALL_DOCUMENT_CODE_REQUEST:
                return state;
            case CORE_LOAD_ALL_DOCUMENT_CODE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_ALL_DOCUMENT_CODE_FAILURE:
                return [];
            default:
                return state;
        }
    },

};
