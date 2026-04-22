import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_ALL_DOCUMENT_CODE_REQUEST,
    CORE_LOAD_ALL_DOCUMENT_CODE_SUCCESS,
    CORE_LOAD_ALL_DOCUMENT_CODE_FAILURE,


} from '../../types';

import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllDocumentCode = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/documentCode`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_ALL_DOCUMENT_CODE_REQUEST,
                {
                    type: CORE_LOAD_ALL_DOCUMENT_CODE_SUCCESS,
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
                CORE_LOAD_ALL_DOCUMENT_CODE_FAILURE,
            ],
        },
    };
};
