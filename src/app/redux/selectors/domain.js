export function selectorAllDomain(state) {
    try {
        return state.allDomain;
    } catch (error) {
        return [];
    }
}
export function getDomainDetailById(state) {
    try {
        return state.domainById;
    } catch (error) {
        return {};
    }
}
