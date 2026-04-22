import moment from 'moment';

const collections = {
    drawing: 'drawing',
    coatings: 'coatings',
    coilTypes: 'coilTypes',
    finEdges: 'finEdges',
    finMaterials: 'finMaterials',
    finPatterns: 'finPatterns',
    finSurfaces: 'finSurfaces',
    hairPins: 'hairPins',
    tubeDimentions: 'tubeDimentions',
    tubeInsideShapes: 'tubeInsideShapes',
    tubeTypes: 'tubeTypes',
    tubeMaterials: 'tubeMaterials',
};

const finMaterialOptions = [
    { key: 'A', value: 'A', text: 'A=Aluminum' },
    { key: 'C', value: 'C', text: 'C=Copper' },
    { key: 'P', value: 'P', text: 'P=Pre-coated' },
];
const finPatternOptions = [
    { key: 'A', value: 'A', text: `A=3/8"(1"x0.750")` },
    { key: 'B', value: 'B', text: `B=3/8"(1"x0.866")` },
    { key: 'C', value: 'C', text: `C=3/8"(1"x0.625")` },
    { key: 'D', value: 'D', text: `D=1/2"(1.25"x1.082")` },
    { key: 'E', value: 'E', text: `E=1/2"(1.38"x1.38")` },
    { key: 'F', value: 'F', text: `F=5/8"(1.5"x1.299")` },
    { key: 'G', value: 'G', text: `G=5/8"(1.97"x1.97")` },
    { key: 'H', value: 'H', text: `H=5/16"(1"x0.75")` },
    { key: 'I', value: 'I', text: `I=5/16"(1"x0.625"` },
    { key: 'J', value: 'J', text: `J=5/16"(1"x0.472")` },
    { key: 'K', value: 'K', text: `K=5/16"(1"x0.695")` },
    { key: 'L', value: 'L', text: `L=7mm.(0.827"x0.5")` },
    { key: 'M', value: 'M', text: `M=5mm.(0.76"x0.441")` },
    { key: 'N', value: 'N', text: `N=1/4"("x")` },
    { key: 'Z', value: 'Z', text: `Z=Other` },
];

const finSurfaceOptions = [
    { key: 'A', value: 'A', text: 'A=Corrugated' },
    { key: 'B', value: 'B', text: 'B=Sine Wave' },
    { key: 'C', value: 'C', text: 'C=Slit' },
    { key: 'D', value: 'D', text: 'D=Sine Wave Slit' },
    { key: 'E', value: 'E', text: 'E=Raise Lance' },
    { key: 'F', value: 'F', text: 'F=Louver' },
    { key: 'G', value: 'G', text: 'G=Plain' },
];

const finEdgeOptions = [
    { key: 'S', value: 'S', text: 'S=Straight' },
    { key: 'R', value: 'R', text: 'R=Ripple' },
];

const tubeTypeOptions = [
    { key: 'H', value: 'H', text: 'H=Hairpin' },
    { key: 'S', value: 'S', text: 'S=Straight' },
];
const tubeDimentionOptions = [
    { key: 'A', value: 'A', text: `A=3/8"` },
    { key: 'B', value: 'B', text: `B=1/2"` },
    { key: 'C', value: 'C', text: `C=5/8"` },
    { key: 'D', value: 'D', text: `D=7` },
    { key: 'E', value: 'E', text: `E=5/16"` },
    { key: 'F', value: 'F', text: `F=5mm.` },
    { key: 'G', value: 'G', text: `G=1/4"` },
];
const tubeMaterialOptions = [
    { key: 'A', value: 'A', text: `A=Aluminum` },
    { key: 'C', value: 'C', text: `C=Copper` },
    { key: 'S', value: 'S', text: `S=Stainless` },
    { key: 'N', value: 'N', text: `N=Copper-Nickel` },
];
const tubeInsideShapeOptions = [
    { key: 'P', value: 'P', text: `P=Plain` },
    { key: 'G', value: 'G', text: `G=Grooved` },
];

const coilType = [
    { key: 'C', value: 'C', text: `C=CONDENSER` },
    { key: 'W', value: 'W', text: `W=WATER` },
    { key: 'E', value: 'E', text: `E=EVAPORATOR` },
    { key: 'Z', value: 'Z', text: `Z=OTHER` },
];
const coilMaterialTube = [
    { key: 'C', value: 'C', text: `C=COPPER` },
    { key: 'A', value: 'A', text: `A=ALUMINUM` },
    { key: 'S', value: 'S', text: `S=STAINLESS` },
    { key: 'N', value: 'N', text: `N=COPPER NICKLE` },
    { key: 'O', value: 'O', text: `O=OTHER` },
];
const coilPipeSize = [
    { key: 'A', value: 'A', text: `A=3/8"` },
    { key: 'B', value: 'B', text: `B=1/2"` },
    { key: 'C', value: 'C', text: `C=5/8"` },
    { key: 'D', value: 'D', text: `D=5/16"` },
    { key: 'E', value: 'E', text: `E=7mm.` },
    { key: 'F', value: 'F', text: `F=5mm.` },
    { key: 'G', value: 'G', text: `G=1/4"` },
];
const coilOrderText = [
    { key: 'N', value: 'N', text: `N=Normal` },
    { key: 'R', value: 'R', text: `R=Repair` },
];

const genderOption = (t) => {
    return [
        { key: 'M', value: 'M', text: t('common.male') },
        { key: 'F', value: 'F', text: t('common.female') },
        { key: 'O', value: 'O', text: t('common.other') },
    ]
}

const convertUnitMoney = (type, value) => {
    switch (type) {
        case 'money':
            let valueConvert = 0;
            if (value) {
                valueConvert = parseFloat(value)
                    .toFixed(2)
                    .replace(/\d(?=(\d{3})+\.)/g, '$&,');
            }
            return valueConvert;

        default:
            return value;
    }
};

const makeSelectOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];

            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.code,
                    value: e.code,
                    text: e.name,
                    valueData: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};
const makeSelectIdOption = (datas, lang, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: lang ? e.nameEn ? e.nameEn : "" : e.nameTh ? e.nameTh : "",
                    valueData: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};
const makeSelectUserIdOption = (datas, lang, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: lang ? e.fullNameEN ? e.fullNameEN : "" : e.fullNameTH ? e.fullNameTH : "",
                    valueData: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};
const makeSelectIdWithAllOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            result.push({
                key: 'ALL',
                value: 'ALL',
                text: 'ALL',
                valueData: 'ALL',
            });
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: e.name,
                    valueData: hasValue ? e.value : null,
                });
            }

            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};
const makeSelectWarehouseIdOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: e.warehouse,
                    valuedata: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};
const makeSelectMaterialIdOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.itemId,
                    value: e.itemId,
                    text: `${e.itemId ? e.itemId + ' ' : ''}${e.itemName ? e.itemName + ' ' : ''}`,
                    onHandQty: e.onHandQty ? e.onHandQty : '',
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const makeSelectWrkCtrNameOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                const name = `${e.wrkCtrId ? `${e.wrkCtrId} ` : ''}${e.name} ${e.resourceData ? `(${e.resourceData.wrkCtrId} ${e.resourceData.name})` : ''}`;
                result.push({
                    key: e.id,
                    value: e.id,
                    text: name,
                    valuedata: e.wrkCtrId ? e.wrkCtrId : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};
const makeSelectWrkCtrIdOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.wrkCtrId,
                    text: e.name,
                    valueData: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const makeSelectIdProdLineOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: e.prodLine ? e.prodLine.itemId : '',
                    valueData: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const makeSelectPipeTypePatternOption = (datas) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];

            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: e.nameIMS,
                    patternId: e.patternId,
                    typeId: e.typeId,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const makeSelectIdCheckboxOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];

            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.id,
                    value: e.id,
                    text: e.name,
                    valueData: hasValue ? e.value : null,
                    isChecked: false,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const makeSelectDocumentCodeOption = (datas, hasValue) => {
    try {
        if (Array.isArray(datas)) {
            let result = [];
            for (let index = 0; index < datas.length; index++) {
                const e = datas[index];
                result.push({
                    key: e.code,
                    value: e.code,
                    text: e.name,
                    valueData: hasValue ? e.value : null,
                });
            }
            return result;
        }
        return [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const zeroPadStart = (str, count) => String(str).padStart(count, '0');
const zeroPadEnd = (str, count) => String(str).padEnd(count, '0');

const encodeBase64 = (value) => {
    let buff = new Buffer(value);
    let base64data = buff.toString('base64');
    return base64data;
};

const decodeBase64 = (value) => {
    let buff = new Buffer(value, 'base64');
    let base64data = buff.toString('utf8'); //ascii
    return base64data;
};

const validateEmail = (email) => {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
};

const diffTime = (start, end) => {
    let millisecond = moment(end).diff(moment(start), 'millisecond');
    let timeDuration = moment.duration(millisecond);
    let days = timeDuration.days();
    let hours = timeDuration.hours();
    let minutes = timeDuration.minutes();
    let seconds = timeDuration.seconds();
    return days ? `${days} Day ${hours}:${minutes}:${seconds}` : `${hours}:${minutes}:${seconds}`;
};

const firstTextUpperCase = (text) => {
    const firstChar = text ? text.charAt(0) : "";
    return firstChar.toUpperCase();
}

const itemStatus = ['WAITING', 'APPROVE', 'GENCODE', 'DELETE'];
const sellOrderStatus = ['SUBMIT', 'PRE-APPROVE', 'APPROVE', 'CUSROMER-APPROVE'];
const measurement = ['Inches', 'mm.'];
const customerType = ['LOCAL', 'INTERNATIONAL'];
const typeOfRequest = ['NEW', 'REV', 'REP'];

const eventKeyHandle = {
    enter: 13,
    back: 111,
    del: 110,
    help: 106,
    up: 109, //Up Keycode: 109 Arrow Up: 38
    down: 107, //Down Keycode: 107 Arrow Down: 40
    arrowUp: 38,
    arrowDown: 40,

    //numlock: 12,
    //
    //message: 91
    //tab: 9
};

const keyboardMode = true;

export {
    collections,
    finMaterialOptions,
    finPatternOptions,
    finSurfaceOptions,
    finEdgeOptions,
    tubeTypeOptions,
    tubeDimentionOptions,
    tubeMaterialOptions,
    tubeInsideShapeOptions,
    coilType,
    coilMaterialTube,
    coilPipeSize,
    coilOrderText,
    makeSelectOption,
    zeroPadStart,
    zeroPadEnd,
    itemStatus,
    makeSelectPipeTypePatternOption,
    makeSelectIdOption,
    encodeBase64,
    decodeBase64,
    sellOrderStatus,
    measurement,
    customerType,
    typeOfRequest,
    makeSelectIdCheckboxOption,
    makeSelectWrkCtrNameOption,
    makeSelectWrkCtrIdOption,
    makeSelectWarehouseIdOption,
    makeSelectIdProdLineOption,
    eventKeyHandle,
    makeSelectIdWithAllOption,
    makeSelectMaterialIdOption,
    convertUnitMoney,
    keyboardMode,
    diffTime,
    firstTextUpperCase,
    makeSelectDocumentCodeOption,
    validateEmail,
    makeSelectUserIdOption,
    genderOption
};
