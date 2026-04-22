class BaseModel {
    constructor(scenario = '') {
        this.scenario = scenario;
        this.errorList = [];
    }

    getRules() {
        return [];
    }

    setData(data = {}) {
        for (const key in data) {
            this.setValueChange(key, data[key]);
        }
    }

    setValueChange(key = '', value = '') {
        if (this.hasOwnProperty(key)) {
            this[key] = value;
        }
    }

    validate() {
        return true;
    }

    hasError(property = undefined) {
        if (!Array.isArray(this.errorList) || this.errorList.length === 0) {
            return false;
        }

        if (property === undefined) {
            return this.errorList.length > 0;
        } else if (this.hasOwnProperty(property)) {
            return this.errorList.find((e) => e.property.toLowerCase() === property.toLowerCase()) !== undefined;
        }

        return false;
    }

    getErrors(property = undefined) {
        if (!Array.isArray(this.errorList) || this.errorList.length === 0) {
            return [];
        }

        if (property === undefined) {
            return this.errorList;
        } else if (this.hasOwnProperty(property)) {
            return this.errorList.filter((e) => e.property.toLowerCase() === property.toLowerCase());
        }

        return [];
    }
}

export default BaseModel;
