export function getTables(state) {
    return state.getTables;
}
export function getTable(state) {
    return state.tableData;
}
export function getPDSFromAx(state) {
    return state.pdsmAxData;
}
export function setStartTime(state) {
    return state.setStartTime;
}
export function setEndTime(state) {
    return state.setEndTime;
}
export function setWorker(state) {
    return state.setWorker;
}

export function reportFinishData(state) {
    return state.reportFinishData;
}
// export function getQRTag(state) {
//     console.log("tagData", state)
//     return state.tagData
// }

// export function getQRTags(state) {
//     console.log("tagDatas", state)
//     return state.tagDatas
// }
