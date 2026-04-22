export function getProjectStrategicObjs(state) {
    try {
        return state.projectStrategicObjList;
    } catch (error) {
        return [];
    }
}

export function getProjectStrategicObj(state) {
    try {
        return state.projectStrategicObjItem;
    } catch (error) {
        return {};
    }
}