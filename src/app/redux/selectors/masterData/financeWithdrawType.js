export function getFinanceWithdrawTypes(state) {
    try {
        return state.financeWithdrawTypes;
    } catch (error) {
        return [];
    }
}

export function getFinanceWithdrawType(state) {
    try {
        return state.financeWithdrawType;
    } catch (error) {
        return {};
    }
}