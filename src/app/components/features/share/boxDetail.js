import React, { Fragment } from 'react';

export const BoxDetailJob = (props) => {
    const { titleName, subTitleName, detailMode } = props;

    return (
        <Fragment>
            <div className={'boxDetailJob'}>
                <div className={'titleDetail'}>{titleName}</div>
                {/* <div className={`${detailMode ? "subTitleDetailMode" : "subTitleDetail"}`}> */}
                <div className={`${detailMode ? 'subTitleDetailMode' : 'subTitleDetail'}`}>{subTitleName}</div>
            </div>
        </Fragment>
    );
};

export const BoxTitleWithBigDetail = (props) => {
    const { titleName, subTitleName, detailMode } = props;
    return (
        <Fragment>
            <div className={'boxTitleWithBigDetail'}>
                <div className={'titleDetail'}>{titleName}</div>
                {/* <div className={`${detailMode ? "subTitleDetailMode" : "subTitleDetail"}`}> */}
                <div className={`${detailMode ? 'subTitleDetailMode' : 'subTitleDetail'}`}>{subTitleName}</div>
            </div>
        </Fragment>
    );
};
