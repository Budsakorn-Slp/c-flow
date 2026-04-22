import axios from 'axios';

const getAPIOptions = (url, token, method = 'GET', body = {}) => {
    const initial = {
        method,
        url,
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    };

    //Object not empty
    if (Object.keys(body).length) {
        return { ...initial, data: body };
    }

    return initial;
};

const request = async (url, method = 'GET', body = {}) => {
    // Token

    // Option
    const options = getAPIOptions(url, null, method, body);

    try {
        let res = await axios(options);

        if (res.data) {
            return res.data.value;
        } else {
            return null;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export default {
    Get: (url) => {
        return request(url, 'GET');
    },
    Post: (url, body = {}) => {
        return request(url, 'POST', body);
    },
    Patch: (url, body = {}) => {
        return request(url, 'PATCH', body);
    },
    Delete: (url) => {
        return request(url, 'DELETE');
    },
};
