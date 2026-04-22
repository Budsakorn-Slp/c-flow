export function getResources(state) {
    try {
        console.log(state);
        return state.resources;
    } catch (error) {
        return [];
    }
}

export function getWareohuses(state) {
    try {
        console.log(state);
        return state.warehouses;
    } catch (error) {
        return [];
    }
}

export function getScraps(state) {
    try {
        console.log(state);
        return state.scraps;
    } catch (error) {
        return [];
    }
}

export function getMaterials(state) {
    try {
        console.log(state);
        return state.materials;
    } catch (error) {
        return [];
    }
}

// export function getMasterStation(state) {
//     try {
//         return state.masterStation
//     } catch (error) {
//         return {}
//     }
// }
