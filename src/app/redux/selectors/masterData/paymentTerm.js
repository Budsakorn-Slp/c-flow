export function getPaymentTerms(state) {
    try {
        return state.paymentTerms;
    } catch (error) {
        return [];
    }
}
//add
export function getCanChangePaymentTerms(state) {
    try {
        return state.canActionsPaymentTerms;
    } catch (error) {
        return [];
    }
}

export function getPaymentTerm(state) {
    try {
        return state.masterPaymentTerm;
    } catch (error) {
        return {};
    }
}