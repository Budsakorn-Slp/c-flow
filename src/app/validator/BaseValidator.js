class BaseValidator {
    constructor(model) {
        this.model = model;
    }

    validate(key = '', value = '') {
        return true;
    }
}

export default BaseValidator;
