import mongoose from 'mongoose';
import { collections } from '../share/constant';

const Schema = mongoose.Schema;

const TransfersSchema = new Schema({
    id: { type: String, default: null },
    orderNo: { type: String, default: null },
    customerType: { type: String, default: null },

    requestType: { type: String, default: null },
    isAlreadySendToNpi: { type: Boolean, default: false },
    isReqSample: { type: Boolean, default: false },
    reqSampleDetail: { type: String, default: null },
    specialInfomation: { type: String, default: null },

    drawingNo: { type: String, default: null },
    drawingRev: { type: String, default: null },

    customerId: { type: String, default: null },
    customer: {},
    custCode: { type: String, default: null },
    custName: { type: String, default: null },

    model: { type: String, default: null },
    code: { type: String, default: null },

    isNormalPriority: { type: Boolean, default: false },
    isWaitingCustomerApprove: { type: Boolean, default: false },
    isCustomerAlreadyApprove: { type: Boolean, default: false },

    isShowApproveButton: { type: Boolean, default: false },
    isShowCancelButton: { type: Boolean, default: false },
    isShowCommentNpi: { type: Boolean, default: false },
    isShowCommentSale: { type: Boolean, default: false },
    isShowCompleteButton: { type: Boolean, default: false },
    isShowCustomerApprove: { type: Boolean, default: false },
    isShowEditButton: { type: Boolean, default: false },
    isShowPreApproveButton: { type: Boolean, default: false },
    isShowRejectButton: { type: Boolean, default: false },
    isShowSendToGenCodeButton: { type: Boolean, default: false },
    isShowShopApproveButton: { type: Boolean, default: false },
    isShowShopSubmitButton: { type: Boolean, default: false },
    isShowSubmitButton: { type: Boolean, default: false },
    isShowSubmitDrawingButton: { type: Boolean, default: false },
    isShowUploadCadDrawingFile: { type: Boolean, default: false },
    isShowUploadCompleteFile: { type: Boolean, default: false },
    isShowUploadCustomerFile: { type: Boolean, default: false },
    isShowUploadDrawingSubmitPdf: { type: Boolean, default: false },
    isShowUploadPdfDrawingFiile: { type: Boolean, default: false },
    isShowUploadReviewFile: { type: Boolean, default: false },
    isShowUploadSaleFile: { type: Boolean, default: false },
    isShowUploadShopSubmitCadFile: { type: Boolean, default: false },
    isShowUploadShopSubmitDxfFile: { type: Boolean, default: false },
    isShowUploadShopSubmitPdfFile: { type: Boolean, default: false },
    logs: [],
    message: [],
    npiMessage: [],
    canSelectREP: { type: Boolean, default: false },
    canSelectREV: { type: Boolean, default: false },

    shipmentDate: { type: Date, default: null },
    productGroupId: { type: String, default: null },
    productGroup: {},
    side: { type: String, default: null },

    status: { type: String, default: null },
    rejectStatus: { type: String, default: null },
    paintLocationIds: [],

    coilTypeId: { type: String, default: null },
    coilType: {},
    tubeTypeAndPatternId: { type: String, default: null },
    tubeTypeAndPattern: {},
    finMaterialId: { type: String, default: null },
    finMaterial: {},
    finSurfaceId: { type: String, default: null },
    finSurface: {},
    finEdgeId: { type: String, default: null },
    finEdge: {},
    tubeMaterialId: { type: String, default: null },
    tubeMaterial: {},
    insideShapeId: { type: String, default: null },
    insideShape: {},
    plateMaterialId: { type: String, default: null },
    plateMaterial: {},
    coatingId: { type: String, default: null },
    coating: {},
    coilSizeText: { type: String, default: null },
    coilSize: [
        // {
        // 	isUserInput: { type: Boolean, default: false },
        // 	fhSize: { type: String, default: null },
        // 	fhMeasurement: { type: String, default: null },
        // 	flSize: { type: String, default: null },
        // 	flMeasurement: { type: String, default: null },
        // }
    ],

    fhSize: { type: String, default: null },
    fhMeasurement: { type: String, default: null },
    flSize: { type: String, default: null },
    flMeasurement: { type: String, default: null },
    isReqDetail: { type: Boolean, default: false },

    rowSize: { type: String, required: false, default: null },
    fpiSize: { type: String, required: false, default: null },
    isRepair: { type: Boolean, default: false },
    isReject: { type: Boolean, default: false },
    isCancel: { type: Boolean, default: false },
    isVoid: { type: Boolean, default: false },
    isInsertNewRev: { type: Boolean, default: false },
    isInsertNewRep: { type: Boolean, default: false },
    fileItems: [
        // {
        // 	stepName: { type: String, default: null },
        // 	datas: [{ type: String, default: null }],
        // 	isOnlyNpi: { type: Boolean, default: false },
        // }
    ],
    createBy: {},
    updateBy: {},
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
//  requestType, custCode, custName
//  , fhSize, flSize, fhMeasurement, flMeasurement, rowSize
//  , fpiSize, tubeMaterialId, coilTypeId, isReqDetail, isReqSample
//  , model, code

TransfersSchema.path('requestType').validate(function (requestType) {
    try {
        if (!requestType) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000001');

TransfersSchema.path('custCode').validate(function (custCode) {
    try {
        if (!custCode) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000002');

TransfersSchema.path('custName').validate(function (custName) {
    try {
        if (!custName) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000003');

TransfersSchema.path('fhSize').validate(function (fhSize) {
    try {
        if (!fhSize) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000004');

TransfersSchema.path('flSize').validate(function (flSize) {
    try {
        if (!flSize) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000005');

TransfersSchema.path('fhMeasurement').validate(function (fhMeasurement) {
    try {
        if (!fhMeasurement) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000006');

TransfersSchema.path('flMeasurement').validate(function (flMeasurement) {
    try {
        if (!flMeasurement) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000007');

TransfersSchema.path('rowSize').validate(function (rowSize) {
    try {
        if (!rowSize) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD0000008');

TransfersSchema.path('fpiSize').validate(function (fpiSize) {
    try {
        if (!fpiSize) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD000009');

TransfersSchema.path('tubeMaterialId').validate(function (tubeMaterialId) {
    try {
        if (!tubeMaterialId) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD000010');

TransfersSchema.path('coilTypeId').validate(function (coilTypeId) {
    try {
        if (!coilTypeId) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD000011');

// TransfersSchema.path("isReqDetail").validate(function (isReqDetail) {
// 	try {
// 		if (!isReqDetail)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000012")

// TransfersSchema.path("isReqSample").validate(function (isReqSample) {
// 	try {
// 		if (!isReqSample)
// 			return false
// 		return true
// 	} catch (error) {
// 		return false
// 	}
// }, "RD000013")

TransfersSchema.path('model').validate(function (model) {
    try {
        if (!model) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD000014');

TransfersSchema.path('code').validate(function (code) {
    try {
        if (!code) return false;
        return true;
    } catch (error) {
        return false;
    }
}, 'RD000015');

/************************************************************************
 *
 * serialize Schema
 *
 *************************************************************************/
TransfersSchema.methods.serialize = function () {
    try {
        let id = this.id ? this.id : '';
        let createDate = this.createDate ? this.createDate : '';
        let updateDate = this.updateDate ? this.updateDate : '';
        let orderNo = this.orderNo ? this.orderNo : '';
        let requestType = this.requestType ? this.requestType : '';
        let drawingNo = this.drawingNo ? this.drawingNo : '';
        let drawingRev = this.drawingRev ? this.drawingRev : '';
        let coilSizeText = this.coilSizeText ? this.coilSizeText : '';
        let model = this.model ? this.model : '';
        let code = this.code ? this.code : '';
        let isCustomerAlreadyApprove = this.isCustomerAlreadyApprove ? this.isCustomerAlreadyApprove : false;
        let isNormalPriority = this.isNormalPriority ? this.isNormalPriority : false;
        let isReqSample = this.isReqSample ? this.isReqSample : false;
        let isWaitingCustomerApprove = this.isWaitingCustomerApprove ? this.isWaitingCustomerApprove : false;

        let isAlreadySendToNpi = this.isAlreadySendToNpi ? this.isAlreadySendToNpi : false;
        let isCancel = this.isCancel ? this.isCancel : false;
        let isInsertNewRep = this.isInsertNewRep ? this.isInsertNewRep : false;
        let isInsertNewRev = this.isInsertNewRev ? this.isInsertNewRev : false;
        let isReject = this.isReject ? this.isReject : false;
        let isRepair = this.isRepair ? this.isRepair : false;

        let reqSampleDetail = this.reqSampleDetail ? this.reqSampleDetail : false;
        let createBy = this.createBy ? this.createBy : '';
        let updateBy = this.updateBy ? this.updateBy : '';
        let status = this.status ? this.status : '';
        let side = this.side ? this.side : '';
        // let coilTypeName = this.coilTypeId ? this.coilTypeId : ""
        let rowSize = this.rowSize ? this.rowSize : '';
        let fpiSize = this.fpiSize ? this.fpiSize : '';
        // let coilSize = this.coilSize ? this.coilSize : []
        let coilSize = this.coilSize ? this.coilSize : [];
        let customerName = null;
        let accountNum = null;
        let customer = this.customer ? this.customer : {};
        let tubeTypeAndPattern = this.tubeTypeAndPattern ? this.tubeTypeAndPattern : {};

        let finMaterial = this.finMaterial ? this.finMaterial : [];
        let finSurface = this.finSurface ? this.finSurface : [];
        let finEdge = this.finEdge ? this.finEdge : [];
        let tubeMaterial = this.tubeMaterial ? this.tubeMaterial : [];
        let insideShape = this.insideShape ? this.insideShape : [];
        let plateMaterial = this.plateMaterial ? this.plateMaterial : [];
        let coating = this.coating ? this.coating : [];

        let paintLocationIds = this.paintLocationIds ? this.paintLocationIds : [];

        let isShowApproveButton = this.isShowApproveButton ? this.isShowApproveButton : false;
        let isShowCancelButton = this.isShowCancelButton ? this.isShowCancelButton : false;
        let isShowCommentNpi = this.isShowCommentNpi ? this.isShowCommentNpi : false;
        let isShowCommentSale = this.isShowCommentSale ? this.isShowCommentSale : false;
        let isShowCompleteButton = this.isShowCompleteButton ? this.isShowCompleteButton : false;
        let isShowCustomerApprove = this.isShowCustomerApprove ? this.isShowCustomerApprove : false;
        let isShowEditButton = this.isShowEditButton ? this.isShowEditButton : false;
        let isShowPreApproveButton = this.isShowPreApproveButton ? this.isShowPreApproveButton : false;
        let isShowRejectButton = this.isShowRejectButton ? this.isShowRejectButton : false;
        let isShowSendToGenCodeButton = this.isShowSendToGenCodeButton ? this.isShowSendToGenCodeButton : false;
        let isShowShopApproveButton = this.isShowShopApproveButton ? this.isShowShopApproveButton : false;
        let isShowShopSubmitButton = this.isShowShopSubmitButton ? this.isShowShopSubmitButton : false;
        let isShowSubmitButton = this.isShowSubmitButton ? this.isShowSubmitButton : false;
        let isShowSubmitDrawingButton = this.isShowSubmitDrawingButton ? this.isShowSubmitDrawingButton : false;
        let isShowUploadCadDrawingFile = this.isShowUploadCadDrawingFile ? this.isShowUploadCadDrawingFile : false;
        let isShowUploadCompleteFile = this.isShowUploadCompleteFile ? this.isShowUploadCompleteFile : false;
        let isShowUploadCustomerFile = this.isShowUploadCustomerFile ? this.isShowUploadCustomerFile : false;
        let isShowUploadDrawingSubmitPdf = this.isShowUploadDrawingSubmitPdf ? this.isShowUploadDrawingSubmitPdf : false;
        let isShowUploadPdfDrawingFiile = this.isShowUploadPdfDrawingFiile ? this.isShowUploadPdfDrawingFiile : false;
        let isShowUploadReviewFile = this.isShowUploadReviewFile ? this.isShowUploadReviewFile : false;
        let isShowUploadSaleFile = this.isShowUploadSaleFile ? this.isShowUploadSaleFile : false;
        let isShowUploadShopSubmitCadFile = this.isShowUploadShopSubmitCadFile ? this.isShowUploadShopSubmitCadFile : false;
        let isShowUploadShopSubmitDxfFile = this.isShowUploadShopSubmitDxfFile ? this.isShowUploadShopSubmitDxfFile : false;
        let isShowUploadShopSubmitPdfFile = this.isShowUploadShopSubmitPdfFile ? this.isShowUploadShopSubmitPdfFile : false;

        let logs = this.logs ? this.logs : [];
        let message = this.message ? this.message : [];
        let npiMessage = this.npiMessage ? this.npiMessage : [];

        let canSelectREP = this.canSelectREP ? this.canSelectREP : false;
        let canSelectREV = this.canSelectREV ? this.canSelectREV : false;

        let specialInfomation = this.specialInfomation ? this.specialInfomation : '';
        let productGroup = this.productGroup ? this.productGroup : {};
        let productGroupId = this.productGroupId ? this.productGroupId : '';
        let rejectStatus = this.rejectStatus ? this.rejectStatus : '';
        let tubeTypeAndPatternId = this.tubeTypeAndPatternId ? this.tubeTypeAndPatternId : '';

        let coilType = this.coilType ? this.coilType : '';
        let coilTypeId = this.coilTypeId ? this.coilTypeId : '';
        let finMaterialId = this.finMaterialId ? this.finMaterialId : '';
        let finSurfaceId = this.finSurfaceId ? this.finSurfaceId : '';
        let finEdgeId = this.finEdgeId ? this.finEdgeId : '';
        let tubeMaterialId = this.tubeMaterialId ? this.tubeMaterialId : '';
        let insideShapeId = this.insideShapeId ? this.insideShapeId : '';
        let plateMaterialId = this.plateMaterialId ? this.plateMaterialId : '';
        let coatingId = this.coatingId ? this.coatingId : '';
        let isVoid = this.isVoid ? this.isVoid : false;
        let fileItems = this.fileItems ? this.fileItems : [];
        // // createDate =
        // if (this.customerId) {
        // 	customerName = this.customerId.custName
        // 	accountNum = this.customerId.accountNum
        // 	// customer = {
        // 	// 	customerName: this.customerId.custName,
        // 	// 	accountNum: this.customerId.accountNum
        // 	// }
        // }

        return {
            specialInfomation,
            productGroup,
            rejectStatus,
            tubeTypeAndPatternId,
            finMaterialId,
            finSurfaceId,
            finEdgeId,
            tubeMaterialId,
            insideShapeId,
            plateMaterialId,
            coatingId,
            isVoid,
            fileItems,

            canSelectREP,
            canSelectREV,
            logs,
            message,
            npiMessage,

            isCancel,
            isInsertNewRep,
            isInsertNewRev,
            isReject,
            isRepair,
            isShowApproveButton,
            isShowCancelButton,
            isShowCommentNpi,
            isShowCommentSale,
            isShowCompleteButton,
            isShowCustomerApprove,
            isShowEditButton,
            isShowPreApproveButton,
            isShowRejectButton,
            isShowSendToGenCodeButton,
            isShowShopApproveButton,
            isShowShopSubmitButton,
            isShowSubmitButton,
            isShowSubmitDrawingButton,
            isShowUploadCadDrawingFile,
            isShowUploadCompleteFile,
            isShowUploadCustomerFile,
            isShowUploadDrawingSubmitPdf,
            isShowUploadPdfDrawingFiile,
            isShowUploadReviewFile,
            isShowUploadSaleFile,
            isShowUploadShopSubmitCadFile,
            isShowUploadShopSubmitDxfFile,
            isShowUploadShopSubmitPdfFile,

            productGroupId,
            coilTypeId,
            coilType,
            paintLocationIds,
            finMaterial,
            finSurface,
            finEdge,
            tubeMaterial,
            insideShape,
            plateMaterial,
            coating,
            isAlreadySendToNpi,
            fpiSize,
            rowSize,
            coilSize,
            side,
            isWaitingCustomerApprove,
            reqSampleDetail,
            isReqSample,
            isNormalPriority,
            customer,
            id,
            status,
            createBy,
            updateBy,
            isCustomerAlreadyApprove,
            model,
            code,
            tubeTypeAndPattern,
            coilSizeText,
            drawingRev,
            drawingNo,
            requestType,
            orderNo,
            createDate,
            updateDate,
            customerName,
            accountNum,
        };
    } catch (error) {
        return null;
    }
};

const ReqDrawingModel = mongoose.model(collections.reqDrawing, TransfersSchema, collections.reqDrawing);

export default ReqDrawingModel;
