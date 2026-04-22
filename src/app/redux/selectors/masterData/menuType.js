export function getMenuTypes(state) {
    try {
        return state.menuTypes;
    } catch (error) {
        return [];
    }
}

export function getMenuType(state) {
    try {
        return state.menuType;
    } catch (error) {
        return {};
    }
}