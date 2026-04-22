import React from 'react';
import L from 'react-loadable';
import LoadingInline from '../loadingInline';

const Loading = () => (
    <div className="module loadableController">
        <LoadingInline />
    </div>
);

export default (opts) =>
    L({
        loading: Loading,
        ...opts,
    });
