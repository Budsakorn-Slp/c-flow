import mongoose from 'mongoose';
import { collections } from '../share/constant';

const Schema = mongoose.Schema;

const SettingSchema = new Schema(
    {
        fin: [
            {
                name: { type: String, default: null },
                code: { type: String, default: null },
                value: { type: Number, default: null },
                unit: { type: String, default: null },
            },
        ],
        plate: [
            {
                name: { type: String, default: null },
                code: { type: String, default: null },
                value: { type: Number, default: null },
                unit: { type: String, default: null },
            },
        ],
        uBend: [
            {
                name: { type: String, default: null },
                code: { type: String, default: null },
                diametor: { type: Number, default: null },
                cost: { type: Number, default: null },
            },
        ],
        header: [
            {
                name: { type: String, default: null },
                code: { type: String, default: null },
                size: { type: Number, default: null },
                od: { type: Number, default: null },
                adaptorCost: { type: String, default: null },
            },
        ],
        hdrCost: { type: Number, default: null },
        createBy: { type: String, default: null },
        updateBy: { type: String, default: null },
    },
    {
        timestamps: { createdAt: 'createDate', updatedAt: 'updateDate' },
    },
);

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

/************************************************************************
 *
 * serialize Schema
 *
 *************************************************************************/
SettingSchema.methods.serialize = function () {
    try {
        let hdrCost = '';
        // let hdrCost = this.hdrCost ? this.hdrCost : ""
        if (this.hdrCost) {
            hdrCost = this.hdrCost;
        }
        return {
            hdrCost,
        };
    } catch (error) {}
};

const SettingModel = mongoose.model(collections.setting, SettingSchema, collections.setting);
export default SettingModel;
