import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_ALL_USER_WITH_INFO_REQUEST,
    CORE_LOAD_ALL_USER_WITH_INFO_SUCCESS,
    CORE_LOAD_ALL_USER_WITH_INFO_FAILURE,


} from '../../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllUserWithInfo = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/user/userWithInfo`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_ALL_USER_WITH_INFO_REQUEST,
                {
                    type: CORE_LOAD_ALL_USER_WITH_INFO_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action();
                        }
                    },
                },
                CORE_LOAD_ALL_USER_WITH_INFO_FAILURE,
            ],
        },
    };
};
