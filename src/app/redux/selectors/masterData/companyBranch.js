export function getCompanyBranchs(state) {
    try {
        return state.companyBranchs;
    } catch (error) {
        return [];
    }
}

export function getCompanyBranch(state) {
    try {
        return state.companyBranch;
    } catch (error) {
        return {};
    }
}