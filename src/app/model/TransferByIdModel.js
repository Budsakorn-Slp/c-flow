import mongoose from 'mongoose';
import { collections } from '../share/constant';

const Schema = mongoose.Schema;

const TransferByIdSchema = new Schema({
    id: { type: String, default: null },
    _id: { type: String, default: null },
    tranferNo: { type: String, default: null },
    status: { type: String, default: null },
    createTranferDate: { type: String, default: null },
    from: { type: String, default: null },
    to: { type: String, default: null },
    isSendToAxSuccess: { type: Boolean, default: null },
    isVoid: { type: Boolean, default: null },
    datas: [
        {
            _id: { type: String, default: null },
            itemId: { type: String, default: null },
            batchId: { type: String, default: null },
            requestQty: { type: Number, default: null },
            qty: { type: Number, default: null },
            prodLineId: { type: String, default: null },
            formularId: { type: String, default: null },
            isDelete: { type: Boolean, default: null },
            deleteBy: {
                username: { type: String, default: null },
            },
            deleteDate: { type: String, default: null },
            receiveQty: { type: Number, default: null },
        },
    ],
    createBy: { type: String, default: null },
    updateBy: { type: String, default: null },
    createDate: { type: String, default: null },
    updateDate: { type: String, default: null },
});
/************************************************************************
 *
 * Get Method
 *
 *************************************************************************/

/************************************************************************
 *
 * Validator Method
 *
 *************************************************************************/
// TransferByIdSchema.path("requestType").validate(function (requestType) {
// 	try {
// 		if (!requestType)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000001")

// TransferByIdSchema.path("custCode").validate(function (custCode) {
// 	try {
// 		if (!custCode)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000002")

// TransferByIdSchema.path("custName").validate(function (custName) {
// 	try {
// 		if (!custName)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000003")

// TransferByIdSchema.path("fhSize").validate(function (fhSize) {
// 	try {
// 		if (!fhSize)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000004")

// TransferByIdSchema.path("flSize").validate(function (flSize) {
// 	try {
// 		if (!flSize)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000005")

// TransferByIdSchema.path("fhMeasurement").validate(function (fhMeasurement) {
// 	try {
// 		if (!fhMeasurement)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000006")

// TransferByIdSchema.path("flMeasurement").validate(function (flMeasurement) {
// 	try {
// 		if (!flMeasurement)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000007")

// TransferByIdSchema.path("rowSize").validate(function (rowSize) {
// 	try {
// 		if (!rowSize)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD0000008")

// TransferByIdSchema.path("fpiSize").validate(function (fpiSize) {
// 	try {
// 		if (!fpiSize)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000009")

// TransferByIdSchema.path("tubeMaterialId").validate(function (tubeMaterialId) {
// 	try {
// 		if (!tubeMaterialId)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000010")

// TransferByIdSchema.path("coilTypeId").validate(function (coilTypeId) {
// 	try {
// 		if (!coilTypeId)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000011")

// TransferByIdSchema.path("model").validate(function (model) {
// 	try {
// 		if (!model)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000014")

// TransferByIdSchema.path("code").validate(function (code) {
// 	try {
// 		if (!code)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000015")

/************************************************************************
 *
 * serialize Schema
 *
 *************************************************************************/
TransferByIdSchema.methods.serialize = function () {
    try {
        let id = this.id ? this.id : '';
        let tranferNo = this.tranferNo ? this.tranferNo : '';
        let status = this.status ? this.status : '';
        let createTranferDate = this.createTranferDate ? this.createTranferDate : '';
        let from = this.from ? this.from : '';
        let to = this.to ? this.to : '';
        let isSendToAxSuccess = this.isSendToAxSuccess ? this.isSendToAxSuccess : false;
        let isVoid = this.isVoid ? this.isVoid : '';
        let datas = this.datas ? this.datas : '';
        let createBy = this.createBy ? this.createBy : '';
        let updateBy = this.updateBy ? this.updateBy : '';
        let createDate = this.createDate ? this.createDate : '';
        let updateDate = this.updateDate ? this.updateDate : '';
        return {
            id,
            tranferNo,
            status,
            createTranferDate,
            from,
            to,
            isSendToAxSuccess,
            isVoid,
            datas,
            createBy,
            updateBy,
            createDate,
            updateDate,
        };
    } catch (error) {
        return null;
    }
};

const TransferByIdModel = mongoose.model(collections.transferById, TransferByIdSchema, collections.transferById);
export default TransferByIdModel;
