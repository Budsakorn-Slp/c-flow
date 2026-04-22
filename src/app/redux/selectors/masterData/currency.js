export function getCurrencys(state) {
    try {
        return state.currencys;
    } catch (error) {
        return [];
    }
}
//---add
export function getCanChangeCurrencys(state) {
    try {
        return state.canActionsCurrencys;
    } catch (error) {
        return [];
    }
}

export function getCurrency(state) {
    try {
        return state.masterCurrency;
    } catch (error) {
        return {};
    }
}