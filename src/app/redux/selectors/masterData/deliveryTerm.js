export function getDeliveryTerms(state) {
    try {
        return state.deliveryTerms;
    } catch (error) {
        return [];
    }
}
export function getCanChangeDeliveryTerms(state) {
    try {
        return state.canActionDeliveryTerms;
    } catch (error) {
        return [];
    }
}
export function getDeliveryTerm(state) {
    try {
        return state.deliveryMasterTerm;
    } catch (error) {
        return {};
    }
}
