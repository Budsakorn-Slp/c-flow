import { CORE_GET_ANNOUNCEMENT_REQUEST, CORE_GET_ANNOUNCEMENT_SUCCESS, CORE_GET_ANNOUNCEMENT_FAILURE, REQUEST_STATE } from '../types'
const requestState = REQUEST_STATE

export default {
    teamAnnounce: (state = requestState, action) => {
        switch (action.type) {
            case CORE_GET_ANNOUNCEMENT_REQUEST:
                return state
            case CORE_GET_ANNOUNCEMENT_SUCCESS:
                if (action.payload && !Array.isArray(action.payload) && typeof action.payload === 'object') {
                    const { result, data } = action.payload
                    if (result && data) {
                        return data
                    }
                    return {}
                } else return {}
            case CORE_GET_ANNOUNCEMENT_FAILURE:
                return {}
            default:
                return state
        }
    }
}
