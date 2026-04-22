export function getJobs(state) {
    try {
        return state.jobs;
    } catch (error) {
        return [];
    }
}

export function getJob(state) {
    try {
        return state.job;
    } catch (error) {
        return {};
    }
}