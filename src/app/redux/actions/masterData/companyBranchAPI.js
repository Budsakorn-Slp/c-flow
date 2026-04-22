import { CALL_API } from 'Middlewares';
import {
    CORE_LOAD_COMPANY_BRANCH_REQUEST,
    CORE_LOAD_COMPANY_BRANCH_SUCCESS,
    CORE_LOAD_COMPANY_BRANCH_FAILURE,

    CORE_LOAD_COMPANY_BRANCH_BY_ID_REQUEST,
    CORE_LOAD_COMPANY_BRANCH_BY_ID_SUCCESS,
    CORE_LOAD_COMPANY_BRANCH_BY_ID_FAILURE,

    CORE_CREATE_COMPANY_BRANCH_REQUEST,
    CORE_CREATE_COMPANY_BRANCH_SUCCESS,
    CORE_CREATE_COMPANY_BRANCH_FAILURE,

    CORE_UPDATE_COMPANY_BRANCH_REQUEST,
    CORE_UPDATE_COMPANY_BRANCH_SUCCESS,
    CORE_UPDATE_COMPANY_BRANCH_FAILURE,

    CORE_DELETE_COMPANY_BRANCH_REQUEST,
    CORE_DELETE_COMPANY_BRANCH_SUCCESS,
    CORE_DELETE_COMPANY_BRANCH_FAILURE,

    CORE_SET_ADMIN_OKR_COMPANY_BRANCH_REQUEST,
    CORE_SET_ADMIN_OKR_COMPANY_BRANCH_SUCCESS,
    CORE_SET_ADMIN_OKR_COMPANY_BRANCH_FAILURE,

} from '../../types';


import { CORE_API_ENDPOINT } from 'Lib';

export const loadAllCompanyBranch = (action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/companyBranch`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_COMPANY_BRANCH_REQUEST,
                {
                    type: CORE_LOAD_COMPANY_BRANCH_SUCCESS,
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
                CORE_LOAD_COMPANY_BRANCH_FAILURE,
            ],
        },
    };
};


export const loadCompanyBranchById = (id, action = null) => {
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/companyBranch/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_LOAD_COMPANY_BRANCH_BY_ID_REQUEST,
                {
                    type: CORE_LOAD_COMPANY_BRANCH_BY_ID_SUCCESS,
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
                CORE_LOAD_COMPANY_BRANCH_BY_ID_FAILURE,
            ],
        },
    };
};

export const createCompanyBranch = (body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/companyBranch`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_COMPANY_BRANCH_REQUEST,
                {
                    type: CORE_CREATE_COMPANY_BRANCH_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    },
                },
                CORE_CREATE_COMPANY_BRANCH_FAILURE,
            ],
        },
    };
};

export const updateCompanyBranch = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/companyBranch/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_COMPANY_BRANCH_REQUEST,
                {
                    type: CORE_UPDATE_COMPANY_BRANCH_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    },
                },
                CORE_UPDATE_COMPANY_BRANCH_FAILURE,
            ],
        },
    };
};

export const deleteCompanyBranch = (id, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/companyBranch/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            types: [
                CORE_DELETE_COMPANY_BRANCH_REQUEST,
                {
                    type: CORE_DELETE_COMPANY_BRANCH_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    },
                },
                CORE_DELETE_COMPANY_BRANCH_FAILURE,
            ],
        },
    };
};



// {{serverComHub}}/companyBranch/setAdminOkr/64a50d800e2fc24b44023df2
export const setAdminOkrCompanyBranch = (id, body, action = null) => {
    let jsonData = ""
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/companyBranch/setAdminOkr/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            types: [
                CORE_SET_ADMIN_OKR_COMPANY_BRANCH_REQUEST,
                {
                    type: CORE_SET_ADMIN_OKR_COMPANY_BRANCH_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            jsonData = json
                            return json;
                        });
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(jsonData);
                        }
                    },
                },
                CORE_SET_ADMIN_OKR_COMPANY_BRANCH_FAILURE,
            ],
        },
    };
};