export function getMenus(state) {
    try {
        return state.menus;
    } catch (error) {
        return [];
    }
}

export function getMenu(state) {
    try {
        return state.menu;
    } catch (error) {
        return {};
    }
}