export function getApproveFlows(state) {
    try {
        return state.approveFlows;
    } catch (error) {
        return [];
    }
}

export function getApproveFlow(state) {
    try {
        return state.approveFlow;
    } catch (error) {
        return {};
    }
}