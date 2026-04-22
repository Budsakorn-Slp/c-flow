import { REQUEST_STATE } from '../redux/types';

export function checkLoadingPage(datas) {
    let isLoading = false;
    if (Array.isArray(datas)) {
        datas.forEach((data) => {
            if (data === REQUEST_STATE) {
                isLoading = true;
            }
        });
    }
    return isLoading;
}

export function mapDataToIds(datas, selectIds, t) {
    let textNoData = '';
    if (t) {
        textNoData = ' (' + t('share.noData') + ')';
    }
    let dataIds = [];
    if (Array.isArray(selectIds)) {
        if (Array.isArray(datas) && datas.length > 0) {
            selectIds.forEach((id) => {
                const indexData = datas.findIndex((data) => data.id === id);
                if (indexData > -1) {
                    const data = datas[indexData];
                    dataIds.push({ id: data.id, name: data.name });
                } else {
                    dataIds.push({ id: id, name: id + textNoData });
                }
            });
        } else {
            dataIds = selectIds.map((e) => {
                return { id: e, name: e + textNoData };
            });
        }
    }

    return dataIds;
}
