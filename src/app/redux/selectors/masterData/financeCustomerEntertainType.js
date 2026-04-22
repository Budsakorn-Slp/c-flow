export function getFinanceCustomerEntertainTypes(state) {
    try {
        return state.financeCustomerEntertainTypes;
    } catch (error) {
        return [];
    }
}

export function getFinanceCustomerEntertainType(state) {
    try {
        return state.financeCustomerEntertainType;
    } catch (error) {
        return {};
    }
}