export function getProjectMemberRoles(state) {
    try {
        return state.projectMemberRoleList;
    } catch (error) {
        return [];
    }
}

export function getProjectMemberRole(state) {
    try {
        return state.projectMemberRoleItem;
    } catch (error) {
        return {};
    }
}