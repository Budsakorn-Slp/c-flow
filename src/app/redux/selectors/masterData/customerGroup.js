export function getCustomerGroups(state) {
    try {
        return state.customerGroups;
    } catch (error) {
        return [];
    }
}
export function getCanChangeCustomerGroups(state) {
    try {
        return state.canActionsCustomerGroups;
    } catch (error) {
        return [];
    }
}

export function getCustomerGroup(state) {
    try {
        return state.masterCustomerGroup;
    } catch (error) {
        return {};
    }
}