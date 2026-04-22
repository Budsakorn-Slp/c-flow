export function getProjects(state) {
    try {
        return state.projects
    } catch (error) {
        return []
    }
}

export function getProject(state) {
    try {
        return state.project
    } catch (error) {
        return {}
    }
}
export function getProjectMemberRole(state) {
    try {
        return state.projectMemberRole
    } catch (error) {
        return []
    }
}
export function getProjectStrategic(state) {
    try {
        return state.projectStrategic
    } catch (error) {
        return []
    }
}
