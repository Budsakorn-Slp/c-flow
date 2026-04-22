import { CORE_API_ENDPOINT } from '../../../lib';
import request from './baseAction';

export const createDrawing = (body) => {
    let url = `${CORE_API_ENDPOINT}/items`;
    return request.Post(url, body);
};
