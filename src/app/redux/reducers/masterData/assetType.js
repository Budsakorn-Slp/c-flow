import {
    CORE_LOAD_ALL_ASSET_TYPE_REQUEST,
    CORE_LOAD_ALL_ASSET_TYPE_SUCCESS,
    CORE_LOAD_ALL_ASSET_TYPE_FAILURE,
    CORE_LOAD_ASSET_TYPE_BY_ID_REQUEST,
    CORE_LOAD_ASSET_TYPE_BY_ID_SUCCESS,
    CORE_LOAD_ASSET_TYPE_BY_ID_FAILURE,

} from '../../types';
import { REQUEST_STATE } from '../../types';

const requestState = REQUEST_STATE;

export default {
    assetTypes: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_ALL_ASSET_TYPE_REQUEST:
                return state;
            case CORE_LOAD_ALL_ASSET_TYPE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload;
                    console.log(action.payload)
                    if (result && datas) {
                        return datas;
                    } else return [];
                } else {
                    return [];
                }
            case CORE_LOAD_ALL_ASSET_TYPE_FAILURE:
                return [];
            default:
                return state;
        }
    },
    masterAssetType: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_ASSET_TYPE_BY_ID_REQUEST:
                return state;
            case CORE_LOAD_ASSET_TYPE_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload;
                    if (result && data) {
                        return data;
                    } else return {};
                } else {
                    return {};
                }
            case CORE_LOAD_ASSET_TYPE_BY_ID_FAILURE:
                return {};
            default:
                return state;
        }
    },
};
