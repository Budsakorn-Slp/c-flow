export function getPurposes(state) {
    try {
        return state.purposes;
    } catch (error) {
        return [];
    }
}

export function getPurpose(state) {
    try {
        return state.purpose;
    } catch (error) {
        return {};
    }
}