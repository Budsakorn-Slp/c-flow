export function getVenders(state) {
    try {
        return state.venders;
    } catch (error) {
        return [];
    }
}

export function getVender(state) {
    try {
        return state.vender;
    } catch (error) {
        return {};
    }
}