import { CORE_API_ENDPOINT } from 'Lib';

export default class Verify {
    constructor() {
        this.url = `${CORE_API_ENDPOINT}/auth/verifyo365`;
        this.urlBypass = `${CORE_API_ENDPOINT}/auth/bypasso365`;
        this.urlVerify = `${CORE_API_ENDPOINT}/auth/verify`;
        this.urlNewPassword = `${CORE_API_ENDPOINT}/auth/newpassword`;
        this.urlForgotPassword = `${CORE_API_ENDPOINT}/auth/forgotpassword`;
        this.urlSendNewPassword = `${CORE_API_ENDPOINT}/auth/forgotpasswordOtp`;
    }

    bypassO365 = (body) => {
        const headers = new Headers({ 'Content-type': 'application/json; charset=UTF-8' });
        const options = {
            headers,
            method: 'POST',
            body: JSON.stringify(body)
        };
        return fetch(this.urlBypass, options)
            .then((response) => response.json())
            .catch((response) => {
                throw new Error(response.text());
            });
    };


    verifyO365 = (body) => {
        const headers = new Headers({ 'Content-type': 'application/json; charset=UTF-8' });
        const options = {
            headers,
            method: 'POST',
            body: JSON.stringify(body)
        };
        return fetch(this.url, options)
            .then((response) => response.json())
            .catch((response) => {
                throw new Error(response.text());
            });
    };

    verify = (body) => {
        const headers = new Headers({ 'Content-type': 'application/json; charset=UTF-8' });
        const options = {
            headers,
            method: 'POST',
            body: JSON.stringify(body)
        };
        return fetch(this.urlVerify, options)
            .then((response) => response.json())
            .catch((response) => {
                throw new Error(response.text());
            });
    };

    newPassword = (body) => {
        const headers = new Headers({ 'Content-type': 'application/json; charset=UTF-8' });
        const options = {
            headers,
            method: 'POST',
            body: JSON.stringify(body)
        };
        return fetch(this.urlNewPassword, options)
            .then((response) => response.json())
            .catch((response) => {
                throw new Error(response.text());
            });
    };
    forgotPassword = (body) => {
        const headers = new Headers({ 'Content-type': 'application/json; charset=UTF-8' });
        const options = {
            headers,
            method: 'POST',
            body: JSON.stringify(body)
        };
        return fetch(this.urlForgotPassword, options)
            .then((response) => response.json())
            .catch((response) => {
                throw new Error(response.text());
            });
    };
    sendNewPassword = (body) => {
        const headers = new Headers({ 'Content-type': 'application/json; charset=UTF-8' });
        const options = {
            headers,
            method: 'POST',
            body: JSON.stringify(body)
        };
        return fetch(this.urlSendNewPassword, options)
            .then((response) => response.json())
            .catch((response) => {
                throw new Error(response.text());
            });
    };
}
