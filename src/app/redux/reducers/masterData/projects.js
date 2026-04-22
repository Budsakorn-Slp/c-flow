import {
    CORE_LOAD_PROJECTS_REQUEST,
    CORE_LOAD_PROJECTS_SUCCESS,
    CORE_LOAD_PROJECTS_FAILURE,
    CORE_LOAD_PROJECTS_BY_ID_REQUEST,
    CORE_LOAD_PROJECTS_BY_ID_SUCCESS,
    CORE_LOAD_PROJECTS_BY_ID_FAILURE,
    CORE_PROJECT_MEMBER_ROLE_REQUEST,
    CORE_PROJECT_MEMBER_ROLE_SUCCESS,
    CORE_PROJECT_MEMBER_ROLE_FAILURE,
    CORE_PROJECT_STRATEGIC_REQUEST,
    CORE_PROJECT_STRATEGIC_SUCCESS,
    CORE_PROJECT_STRATEGIC_FAILURE
} from '../../types'
import { REQUEST_STATE } from '../../types'

const requestState = REQUEST_STATE

export default {
    projects: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_PROJECTS_REQUEST:
                return state
            case CORE_LOAD_PROJECTS_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    } else return []
                } else {
                    return []
                }
            case CORE_LOAD_PROJECTS_FAILURE:
                return []
            default:
                return state
        }
    },
    project: (state = requestState, action) => {
        switch (action.type) {
            case CORE_LOAD_PROJECTS_BY_ID_REQUEST:
                return state
            case CORE_LOAD_PROJECTS_BY_ID_SUCCESS:
                if (action.payload) {
                    const { result, data } = action.payload
                    if (result && data) {
                        return data
                    } else return {}
                } else {
                    return {}
                }
            case CORE_LOAD_PROJECTS_BY_ID_FAILURE:
                return {}
            default:
                return state
        }
    },
    projectMemberRole: (state = requestState, action) => {
        switch (action.type) {
            case CORE_PROJECT_MEMBER_ROLE_REQUEST:
                return state
            case CORE_PROJECT_MEMBER_ROLE_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    } else return []
                } else {
                    return []
                }
            case CORE_PROJECT_MEMBER_ROLE_FAILURE:
                return []
            default:
                return state
        }
    },
    projectStrategic: (state = requestState, action) => {
        switch (action.type) {
            case CORE_PROJECT_STRATEGIC_REQUEST:
                return state
            case CORE_PROJECT_STRATEGIC_SUCCESS:
                if (action.payload) {
                    const { result, datas } = action.payload
                    if (result && datas) {
                        return datas
                    } else return []
                } else {
                    return []
                }
            case CORE_PROJECT_STRATEGIC_FAILURE:
                return []
            default:
                return state
        }
    }
}
