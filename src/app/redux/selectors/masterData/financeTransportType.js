export function getFinanceTransportTypes(state) {
    try {
        return state.financeTransportTypes;
    } catch (error) {
        return [];
    }
}

export function getFinanceTransportType(state) {
    try {
        return state.financeTransportType;
    } catch (error) {
        return {};
    }
}