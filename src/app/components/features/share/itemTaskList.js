import React, { Fragment } from 'react';

import { Grid } from 'semantic-ui-react';

export const ItemTaskList = (props) => {
    const { header, selectData, textCenter, columnTest, isFieldInput, name, value, onChange, defaultValue, typeInput, inputRef, divRef } = props;
    let dataRender = [];
    const columnNumber = columnTest ? columnTest.length : 0;
    let setLayout = () => {
        for (let index = 0; index < columnNumber; index++) {
            const e = columnTest[index];
            dataRender.push(
                <Grid.Column>
                    <p
                        key={index}
                        className={`${header ? 'itemTaskHeader' : 'itemTask'}`}
                        style={textCenter ? { textAlign: 'center', verticalAlign: 'middle' } : { verticalAlign: 'middle' }}
                        onClick={selectData}
                    >
                        {e}
                    </p>
                </Grid.Column>,
            );
        }
    };

    let classN = () => {
        let cName = '';
        // if (isSelectRow) {
        //     cName = isSelectRow === id ? "itemsListMark" : "itemsList"
        // } else {
        //     cName = "itemsList"
        // }
        cName = 'itemsList';

        return cName; //isSelectRow === id ? "itemsListMark" : "itemsList"} tabIndex={`${header ? "" : '0'}`
    };

    return (
        <Fragment>
            {setLayout()}
            {/* <div className="itemsList" tabIndex={`${header ? "" : '0'}`} > */}
            <div className={classN()} ref={divRef} tabIndex={!isFieldInput ? `${header ? '' : '0'}` : undefined}>
                <Grid>
                    <Grid.Row columns={isFieldInput ? columnNumber + 1 : columnNumber}>
                        {dataRender}
                        {isFieldInput && (
                            <Grid.Column>
                                {/* <Form>
                                    <Form.Field
                                        control={Input}
                                        onChange={onChange}
                                        name={name}
                                        value={value}
                                        defaultValue={defaultValue}
                                        type={typeInput ? typeInput : ""}
                                        // autoFocus={autoFocus}
                                        ref={inputRef}
                                    />
                                </Form> */}
                                <input
                                    onChange={onChange}
                                    name={name}
                                    value={value}
                                    defaultValue={defaultValue}
                                    type={typeInput ? typeInput : 'string'}
                                    className="inputWithRef"
                                    ref={inputRef}
                                />
                            </Grid.Column>
                        )}
                    </Grid.Row>
                </Grid>
            </div>
        </Fragment>
    );
};
