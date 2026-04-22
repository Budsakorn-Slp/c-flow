export function getIntegration(state) {
    try {
        return state.integration;
    } catch (error) {
        return {};
    }
}