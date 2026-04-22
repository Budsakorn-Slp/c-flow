export function getDeliveryModes(state) {
    try {
        return state.deliveryModes;
    } catch (error) {
        return [];
    }
}
export function getCanChangeDeliveryModes(state) {
    try {
        return state.canActionDeliveryModes;
    } catch (error) {
        return [];
    }
}

export function getDeliveryMode(state) {
    try {
        return state.deliveryMasterMode;
    } catch (error) {
        return {};
    }
}