export function getUsers(state) {
    let users = state.allUser
    return users
}
export function getUser(state) {
    let user = state.user
    // if (!Array.isArray(user) && typeof user === 'object') {
    //     let model = new UserModel('view');
    //     model.setData(user);
    //     user = model;
    // }
    return user
}
export function getTeams(state) {
    let teams = state.teams
    return teams
}
export function getTeam(state) {
    let team = state.team
    return team
}
export function getUserInTeams(state) {
    let members = state.userInTeam
    return members
}
export function getUserMenu(state) {
    let menus = state.userMenu
    return menus
}
export function getCanActionsUser(state) {
    let result = state.canActionsUser
    return result
}
