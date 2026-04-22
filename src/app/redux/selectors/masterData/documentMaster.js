export function getDocumentMasters(state) {
    try {
        return state.allDocumentCode;
    } catch (error) {
        return [];
    }
}