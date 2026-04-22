export function getHrLeaveOutSiteTypes(state) {
    try {
        return state.hrLeaveOutSiteTypes;
    } catch (error) {
        return [];
    }
}

export function getHrLeaveOutSiteType(state) {
    try {
        return state.hrLeaveOutSiteType;
    } catch (error) {
        return {};
    }
}