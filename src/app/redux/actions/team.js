import { CALL_API } from 'Middlewares'
import {
    CORE_CREATE_TEAM_REQUEST,
    CORE_CREATE_TEAM_SUCCESS,
    CORE_CREATE_TEAM_FAILURE,
    CORE_UPDATE_TEAM_REQUEST,
    CORE_UPDATE_TEAM_SUCCESS,
    CORE_UPDATE_TEAM_FAILURE,
    CORE_DELETE_TEAM_REQUEST,
    CORE_DELETE_TEAM_SUCCESS,
    CORE_DELETE_TEAM_FAILURE,
    CORE_UPDATE_LOGO_REQUEST,
    CORE_UPDATE_LOGO_SUCCESS,
    CORE_UPDATE_LOGO_FAILURE,
    CORE_UPDATE_BANNER_REQUEST,
    CORE_UPDATE_BANNER_SUCCESS,
    CORE_UPDATE_BANNER_FAILURE,
    CORE_GET_ANNOUNCEMENT_REQUEST,
    CORE_GET_ANNOUNCEMENT_SUCCESS,
    CORE_GET_ANNOUNCEMENT_FAILURE
} from '../types'
import { CORE_API_ENDPOINT } from 'Lib'

export const adminCreateTeam = (body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/team`,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_CREATE_TEAM_REQUEST,
                {
                    type: CORE_CREATE_TEAM_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_CREATE_TEAM_FAILURE
            ]
        }
    }
}
export const updateTeam = (id, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/team/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_TEAM_REQUEST,
                {
                    type: CORE_UPDATE_TEAM_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_UPDATE_TEAM_FAILURE
            ]
        }
    }
}
export const updateLogo = (id, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/team/logo/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_LOGO_REQUEST,
                {
                    type: CORE_UPDATE_LOGO_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_UPDATE_LOGO_FAILURE
            ]
        }
    }
}
export const updateBanner = (id, body, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/admin/team/banner/${id}`,
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            types: [
                CORE_UPDATE_BANNER_REQUEST,
                {
                    type: CORE_UPDATE_BANNER_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_UPDATE_BANNER_FAILURE
            ]
        }
    }
}
export const deleteTeam = (id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/team/${id}`,
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_DELETE_TEAM_REQUEST,
                {
                    type: CORE_DELETE_TEAM_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_DELETE_TEAM_FAILURE
            ]
        }
    }
}
export const callTeamAnnounce = (id, action) => {
    let result = null
    return {
        [CALL_API]: {
            endpoint: `${CORE_API_ENDPOINT}/teamAnnounce/${id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            types: [
                CORE_GET_ANNOUNCEMENT_REQUEST,
                {
                    type: CORE_GET_ANNOUNCEMENT_SUCCESS,
                    payload(action, state, res) {
                        return res.json().then((json) => {
                            result = json
                            return json
                        })
                    },
                    callBack() {
                        if (typeof action === 'function') {
                            action(result)
                        }
                    }
                },
                CORE_GET_ANNOUNCEMENT_FAILURE
            ]
        }
    }
}
