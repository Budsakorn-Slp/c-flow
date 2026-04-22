import BaseModel from './BaseModel';

class UserModel extends BaseModel {
    constructor(scenario) {
        super(scenario);
        this.username = '';
        this.name = '';
        this.userId = '';
        this.fullName = '';
        this.isAdmin = false;
        this.isNpiAdmin = false;
        this.costCenterName = '';
        this.empId = '';
    }

    setValueChange(key = '', value = '', checked = true) {
        if (this.hasOwnProperty(key)) {
            this[key] = value;
        }
    }

    setData(data = {}) {
        this.masterData = data;
        if (typeof data === 'object')
            for (const key in data) {
                this[key] = data[key];
                if (key === 'role' && data[key] && typeof data[key] === 'object') {
                    this.roleId = data[key].roleId;
                }
            }
    }
}

export default UserModel;
