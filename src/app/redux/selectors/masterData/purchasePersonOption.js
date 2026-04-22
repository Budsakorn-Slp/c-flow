export function getPurchasePersons(state) {
    try {
        return state.purchasePersons;
    } catch (error) {
        return [];
    }
}

export function getPurchasePerson(state) {
    try {
        return state.purchasePerson;
    } catch (error) {
        return {};
    }
}