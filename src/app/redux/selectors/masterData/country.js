export function getCountrys(state) {
    try {
        return state.countrys;
    } catch (error) {
        return [];
    }
}
//add
export function getCanChangeCountrys(state) {
    try {
        return state.canActionsCountrys;
    } catch (error) {
        return [];
    }
}

export function getCountry(state) {
    try {
        return state.masterCountry;
    } catch (error) {
        return {};
    }
}