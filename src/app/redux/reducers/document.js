import {
    CORE_GET_DOC_APPROVAL_BY_CODE_REQUEST,
    CORE_GET_DOC_APPROVAL_BY_CODE_SUCCESS,
    CORE_GET_DOC_APPROVAL_BY_CODE_FAILURE,
    CORE_GET_DOC_DOCUMENTS_REQUEST,
    CORE_GET_DOC_DOCUMENTS_SUCCESS,
    CORE_GET_DOC_DOCUMENTS_FAILURE,
    CORE_GET_DOC_BY_ID_REQUEST,
    CORE_GET_DOC_BY_ID_SUCCESS,
    CORE_GET_DOC_BY_ID_FAILURE,
    CORE_GET_DOC_DOCUMENTS_MY_APPROVE_REQUEST,
    CORE_GET_DOC_DOCUMENTS_MY_APPROVE_SUCCESS,
    CORE_GET_DOC_DOCUMENTS_MY_APPROVE_FAILURE,
    CORE_GET_DOC_TYPE_BY_CODE_REQUEST,
    CORE_GET_DOC_TYPE_BY_CODE_SUCCESS,
    CORE_GET_DOC_TYPE_BY_CODE_FAILURE,
    CORE_GET_ASSETS_REQUEST,
    CORE_GET_ASSETS_SUCCESS,
    CORE_GET_ASSETS_FAILURE,
    CORE_GET_ASSETS_TYPE_REQUEST,
    CORE_GET_ASSETS_TYPE_SUCCESS,
    CORE_GET_ASSETS_TYPE_FAILURE,
    CORE_GET_PC_OPTIONS_REQUEST,
    CORE_GET_PC_OPTIONS_SUCCESS,
    CORE_GET_PC_OPTIONS_FAILURE,
    CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_REQUEST,
    CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_SUCCESS,
    CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_FAILURE,
    CORE_GET_TRANSPOT_TYPE_REQUEST,
    CORE_GET_TRANSPOT_TYPE_SUCCESS,
    CORE_GET_TRANSPOT_TYPE_FAILURE,
    CORE_GET_OIL_TYPE_REQUEST,
    CORE_GET_OIL_TYPE_SUCCESS,
    CORE_GET_OIL_TYPE_FAILURE,
    CORE_GET_DOC_TYPE_BY_FINANCE_REQUEST,
    CORE_GET_DOC_TYPE_BY_FINANCE_SUCCESS,
    CORE_GET_DOC_TYPE_BY_FINANCE_FAILURE,
    CORE_GET_PROJECT_OPTIONS_REQUEST,
    CORE_GET_PROJECT_OPTIONS_SUCCESS,
    CORE_GET_PROJECT_OPTIONS_FAILURE,
    CORE_GET_PROJ_DOCUMENTS_REQUEST,
    CORE_GET_PROJ_DOCUMENTS_SUCCESS,
    CORE_GET_PROJ_DOCUMENTS_FAILURE,
    CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_REQUEST,
    CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_SUCCESS,
    CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_FAILURE,
    CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_REQUEST,
    CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_SUCCESS,
    CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_FAILURE,
    CORE_GET_MY_VIEWER_REQUEST,
    CORE_GET_MY_VIEWER_SUCCESS,
    CORE_GET_MY_VIEWER_FAILURE,
    CORE_GET_ASSETS_IT_REQUEST,
    CORE_GET_ASSETS_IT_SUCCESS,
    CORE_GET_ASSETS_IT_FAILURE,
    REQUEST_STATE
} from '../types'
const requestState = REQUEST_STATE

export default {
    documents: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_APPROVAL_BY_CODE_REQUEST:
                return state
            case CORE_GET_DOC_APPROVAL_BY_CODE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_DOC_APPROVAL_BY_CODE_FAILURE:
                return []
            default:
                return state
        }
    },
    projectList: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_PROJ_DOCUMENTS_REQUEST:
                return state
            case CORE_GET_PROJ_DOCUMENTS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_PROJ_DOCUMENTS_FAILURE:
                return []
            default:
                return state
        }
    },
    documentList: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_DOCUMENTS_REQUEST:
                return state
            case CORE_GET_DOC_DOCUMENTS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_DOC_DOCUMENTS_FAILURE:
                return []
            default:
                return state
        }
    },
    myDocumentList: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_DOCUMENTS_MY_APPROVE_REQUEST:
                return state
            case CORE_GET_DOC_DOCUMENTS_MY_APPROVE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_DOC_DOCUMENTS_MY_APPROVE_FAILURE:
                return []
            default:
                return state
        }
    },
    projectMyApproveList: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_REQUEST:
                return state
            case CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_PROJ_DOCUMENTS_MY_APPROVE_FAILURE:
                return []
            default:
                return state
        }
    },
    projectMyDelegateList: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_REQUEST:
                return state
            case CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_DOC_DOCUMENTS_MY_DELEGATE_FAILURE:
                return []
            default:
                return state
        }
    },
    projectMyViewerList: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_MY_VIEWER_REQUEST:
                return state
            case CORE_GET_MY_VIEWER_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_MY_VIEWER_FAILURE:
                return []
            default:
                return state
        }
    },
    documentByID: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_BY_ID_REQUEST:
                return state
            case CORE_GET_DOC_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload
                    if (result && data) {
                        return data
                    }
                    return {}
                } else return {}
            case CORE_GET_DOC_BY_ID_FAILURE:
                return {}
            default:
                return state
        }
    },
    detailDocumentByType: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_TYPE_BY_CODE_REQUEST:
                return state
            case CORE_GET_DOC_TYPE_BY_CODE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_DOC_TYPE_BY_CODE_FAILURE:
                return []
            default:
                return state
        }
    },
    detailDocumentByTypeFinance: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_DOC_TYPE_BY_FINANCE_REQUEST:
                return state
            case CORE_GET_DOC_TYPE_BY_FINANCE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_DOC_TYPE_BY_FINANCE_FAILURE:
                return []
            default:
                return state
        }
    },
    assetsIT: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ASSETS_IT_REQUEST:
                return state
            case CORE_GET_ASSETS_IT_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload
                    if (result && data) {
                        return data
                    }
                    return {}
                } else return {}
            case CORE_GET_ASSETS_IT_FAILURE:
                return {}
            default:
                return state
        }
    },
    assets: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ASSETS_REQUEST:
                return state
            case CORE_GET_ASSETS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_ASSETS_FAILURE:
                return []
            default:
                return state
        }
    },
    assetType: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ASSETS_TYPE_REQUEST:
                return state
            case CORE_GET_ASSETS_TYPE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_ASSETS_TYPE_FAILURE:
                return []
            default:
                return state
        }
    },
    purchasePersonOption: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_PC_OPTIONS_REQUEST:
                return state
            case CORE_GET_PC_OPTIONS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_PC_OPTIONS_FAILURE:
                return []
            default:
                return state
        }
    },
    customerEntertainOption: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_REQUEST:
                return state
            case CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_CUSTOMER_ENTERTAIN_OPTIONS_FAILURE:
                return []
            default:
                return state
        }
    },
    transpotTypeOption: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_TRANSPOT_TYPE_REQUEST:
                return state
            case CORE_GET_TRANSPOT_TYPE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_TRANSPOT_TYPE_FAILURE:
                return []
            default:
                return state
        }
    },
    oilTypeOption: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_OIL_TYPE_REQUEST:
                return state
            case CORE_GET_OIL_TYPE_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload
                    if (result && data) {
                        return data
                    }
                    return {}
                } else return {}
            case CORE_GET_OIL_TYPE_FAILURE:
                return {}
            default:
                return state
        }
    },
    projectOption: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_PROJECT_OPTIONS_REQUEST:
                return state
            case CORE_GET_PROJECT_OPTIONS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    }
                    return []
                } else return []
            case CORE_GET_PROJECT_OPTIONS_FAILURE:
                return []
            default:
                return state
        }
    }
}
