const validate = {
    isObject(data) {
        if (data && !Array.isArray(data) && typeof data === 'object') {
            return true;
        }
        return false;
    },
};

export default validate;
