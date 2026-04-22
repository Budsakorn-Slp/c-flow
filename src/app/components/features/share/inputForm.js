import React, { Component, createRef } from 'react';
import { Grid, Form, Input, Checkbox, Icon, Button, TextArea, Divider } from 'semantic-ui-react';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, DatePicker, TimePicker } from '@material-ui/pickers';
import moment from 'moment';
// import { EditorState, ContentState } from 'draft-js'; //convertToRaw,
import { Editor } from 'react-draft-wysiwyg';
// import draftToHtml from 'draftjs-to-html';
// import htmlToDraft from 'html-to-draftjs';
import { translate } from 'react-switch-lang';

class FormInput extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { configCustom } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapValid = '',
            mapIsSubject = false,
            objConfig = {
                fluid: true
            };

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired, valid, isFluid } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (valid) {
                mapValid = valid;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
            if (isFluid === false) {
                objConfig.fluid = false;
            }
        }
        return (
            <div className="module inputForm">
                {/* <Form.Field className='formField'> */}
                {mapIsSubject && (
                    <div className="labelInput">
                        <p className="subject">{mapSubject}</p>
                        {mapIsRequired === true && <p className="required">*</p>}
                    </div>
                )}
                <Input
                    // fluid
                    {...objConfig}
                    {...config}
                />
                {/* </Form.Field> */}
                {mapValid && <p className="textValid">{mapValid}</p>}
            </div>
        );
    }
}

class FormTextArea extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { configCustom } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapValid = '',
            mapIsSubject = false;

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired, valid } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (valid) {
                mapValid = valid;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
        }
        return (
            <div className="module inputForm">
                <Form.Field className="formField">
                    {mapIsSubject && (
                        <div className="labelInput">
                            <p className="subject">{mapSubject}</p>
                            {mapIsRequired === true && <p className="required">*</p>}
                        </div>
                    )}
                    <TextArea {...config} />
                </Form.Field>
                {mapValid && <p className="textValid">{mapValid}</p>}
            </div>
        );
    }
}

class FormDropdown extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { configCustom } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapValid = '',
            mapIsSubject = false;

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired, valid } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (valid) {
                mapValid = valid;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
        }
        return (
            <div className="module inputForm">
                <Form.Field className="formField">
                    {mapIsSubject === true && (
                        <div className="labelInput">
                            <p className="subject">{mapSubject}</p>
                            {mapIsRequired === true && <p className="required">*</p>}
                        </div>
                    )}
                    <Form.Dropdown selectOnBlur={false} fluid search={config.search} selection {...config} />
                </Form.Field>
                {mapValid && <p className="textValid">{mapValid}</p>}
            </div>
        );
    }
}

class FormCheckbox extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { configCustom } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '';

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { subject } = configNew;
            if (subject) {
                mapSubject = subject;
            }
        }
        return (
            <div className="module inputForm">
                <Form.Field className="formField">
                    <Checkbox label={mapSubject} {...config} />
                </Form.Field>
            </div>
        );
    }
}

class LabelInput extends Component {
    render() {
        const { configCustom } = this.props;
        const configNew = configCustom;

        let mapSubject = '',
            mapIsRequired = false;

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { subject, isRequired } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
        }

        return (
            <div className="module inputForm">
                <div className="labelInput">
                    <p className="subject">{mapSubject}</p>
                    {mapIsRequired === true && <p className="required">*</p>}
                </div>
            </div>
        );
    }
}

class BoxInput extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { configCustom, content } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapVerticalAlign = 'middle';

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { subject, isRequired, verticalAlign } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (verticalAlign) {
                mapVerticalAlign = verticalAlign;
            }
        }

        let classPadding = '';

        if (mapVerticalAlign === 'top') {
            classPadding = 'boxColumSubjectTop';
        }

        return (
            <div className="module inputForm">
                <Grid className="gridNoPaddingMargin">
                    <Grid.Column mobile={16} tablet={4} computer={4} verticalAlign={mapVerticalAlign} className={classPadding}>
                        <div className="labelInput">
                            <p className="subject">{mapSubject}</p>
                            {mapIsRequired === true && <p className="required">*</p>}
                        </div>
                    </Grid.Column>
                    <Grid.Column mobile={16} tablet={12} computer={12}>
                        {content && content}
                    </Grid.Column>
                </Grid>
            </div>
        );
    }
}

class FormDatePicker extends Component {
    constructor(props) {
        super(props);
        this.state = {
            open: false,
            dateValue: moment()
        };
    }

    trigger = () => {
        this.setState({
            open: !this.state.open
        });
    };

    handleDateChange = (date, isCheckValue) => {
        if (isCheckValue) {
            const { name } = this.props;
            this.props.onChange(null, { name, value: moment(date) });
        } else {
            this.setState({
                dateValue: moment(date),
                open: !this.state.open
            });
        }
    };

    render() {
        const { open, dateValue } = this.state;
        const { configCustom } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapValid = '',
            mapIsSubject = false,
            mapValue = dateValue,
            isDisabled = false;

        let isCheckValue = false;

        if (config.value) {
            isCheckValue = true;
            mapValue = moment(config.value);
        }

        if (typeof config.disabled === 'boolean') {
            isDisabled = config.disabled;
        }

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired, valid } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (valid) {
                mapValid = valid;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
        }

        return (
            <div className="module inputForm">
                <Form.Field className={`formField pickerType ${isDisabled ? 'disabledInput' : ''}`}>
                    {mapIsSubject && (
                        <div className="labelInput">
                            <p className="subject">{mapSubject}</p>
                            {mapIsRequired === true && <p className="required">*</p>}
                        </div>
                    )}

                    <Input disabled className="inputPicker" fluid value={mapValue.format('YYYY-MM-DD')} />

                    <span className="btnPicker">
                        <Button icon basic size="small" onClick={this.trigger} disabled={isDisabled}>
                            <Icon name="calendar alternate outline" />
                        </Button>
                    </span>
                    <span className="hidePicker">
                        <MuiPickersUtilsProvider utils={DateFnsUtils}>
                            <DatePicker
                                value={new Date(mapValue.format('YYYY-MM-DD HH:mm:ss'))}
                                open={open}
                                onClose={this.trigger}
                                onChange={(date) => this.handleDateChange(date, isCheckValue)}
                            />
                        </MuiPickersUtilsProvider>
                    </span>
                </Form.Field>
                {mapValid && <p className="textValid">{mapValid}</p>}
            </div>
        );
    }
}

class FormTimePicker extends Component {
    constructor(props) {
        super(props);
        this.state = {
            open: false,
            dateValue: moment()
        };
    }

    trigger = () => {
        this.setState({
            open: !this.state.open
        });
    };

    handleDateChange = (date, isCheckValue) => {
        if (isCheckValue) {
            const { name } = this.props;
            this.props.onChange(null, { name, value: date });
        } else {
            this.setState({
                dateValue: moment(date),
                open: !this.state.open
            });
        }
    };

    checkDateTime = (value) => {
        const checkDate = moment(value);
        return checkDate.isValid();
    };

    render() {
        const { open, dateValue } = this.state;
        const { configCustom } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapValid = '',
            mapIsSubject = false,
            mapValue = dateValue,
            isDisabled = false;

        let isCheckValue = false;

        if (config.value) {
            isCheckValue = true;
            mapValue = moment(config.value);
            // if (this.checkDateTime(config.value)) {
            // 	isCheckValue = true
            // 	mapValue = moment(config.value)
            // }
        }

        if (typeof config.disabled === 'boolean') {
            isDisabled = config.disabled;
        }

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired, valid } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (valid) {
                mapValid = valid;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
        }

        return (
            <div className="module inputForm">
                <Form.Field className={`formField pickerType ${isDisabled ? 'disabledInput' : ''}`}>
                    {mapIsSubject && (
                        <div className="labelInput">
                            <p className="subject">{mapSubject}</p>
                            {mapIsRequired === true && <p className="required">*</p>}
                        </div>
                    )}

                    <Input disabled className="inputPicker" fluid value={mapValue.format('HH:mm')} />

                    <span className="btnPicker">
                        <Button icon basic size="small" onClick={this.trigger} disabled={isDisabled}>
                            <Icon name="clock outline" />
                        </Button>
                    </span>
                    <span className="hidePicker">
                        <MuiPickersUtilsProvider utils={DateFnsUtils}>
                            <TimePicker
                                ampm={false}
                                clearable={false}
                                value={new Date(mapValue.format('YYYY-MM-DD HH:mm:ss'))}
                                onClose={this.trigger}
                                onChange={(date) => this.handleDateChange(date, isCheckValue)}
                                open={open}
                            />
                        </MuiPickersUtilsProvider>
                    </span>
                </Form.Field>
                {mapValid && <p className="textValid">{mapValid}</p>}
            </div>
        );
    }
}

class BoxHeaderTab extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        const { textHeader, componentRight } = this.props;

        return (
            <div className="module inputForm">
                <Grid className="gridNoPaddingMargin">
                    <Grid.Column width={8} verticalAlign="bottom">
                        <p className="headerBoxHeaderTap">{textHeader}</p>
                    </Grid.Column>
                    <Grid.Column width={8} textAlign="right">
                        {componentRight}
                    </Grid.Column>
                    <Grid.Column width={16} verticalAlign="bottom">
                        <Divider />
                    </Grid.Column>
                </Grid>
            </div>
        );
    }
}

class FormInputHtml extends Component {
    // onEditorStateChange = (editorState) => {
    // 	const { name, onChange } = this.props
    // 	if (name && typeof onChange === 'function') {
    // 		onChange(null, { name, editorState })
    // 	}
    // };

    render() {
        const { configCustom, value, onChange } = this.props;
        const configNew = configCustom;
        let mapSubject = '',
            mapIsRequired = false,
            mapIsSubject = false;

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
        }

        // let editorState = EditorState.createEmpty()
        // if (value && typeof value === 'string') {
        // 	let draft = htmlToDraft(value)
        // 	if (draft) {
        // 		const contentDraft = ContentState.createFromBlockArray(draft.contentBlocks)
        // 			, editorDraft = EditorState.createWithContent(contentDraft)

        // 		editorState = editorDraft
        // 	}
        // }

        return (
            <div className="module inputForm">
                {mapIsSubject && (
                    <div className="labelInput">
                        <p className="subject">{mapSubject}</p>
                        {mapIsRequired === true && <p className="required">*</p>}
                    </div>
                )}
                <div>
                    <Editor
                        editorState={value}
                        // wrapperClassName="demo-wrapper"
                        editorClassName="editorInputHtml"
                        onEditorStateChange={onChange}
                    />
                </div>
            </div>
        );
    }
}

class FormInputFile extends Component {
    constructor(props) {
        super(props);
        this.state = {};

        this.refInputFile = createRef();
    }

    focusInput = () => {
        this.refInputFile.current.click();
    };

    handleChangeImage = (e) => {
        const { name } = this.props;
        // get the files
        let files = e.target.files;
        // Process each file
        var allFiles = [];

        for (var i = 0; i < files.length; i++) {
            let file = files[i];

            // Make new FileReader
            let reader = new FileReader();

            // Convert the file to base64 text
            reader.readAsDataURL(file);

            // on reader load somthing...
            reader.onload = () => {
                // Make a fileInfo Object
                let fileInfo = {
                    name: file.name,
                    type: file.type,
                    size: Math.round(file.size / 1000) + ' kB',
                    base64: reader.result,
                    file: file
                };
                // Push it to the state
                allFiles.push(fileInfo);

                // If all files have been proceed
                if (allFiles.length === files.length) {
                    // Apply Callback function
                    this.props.onChange(e, { name: name, value: allFiles[0] });
                }
            }; // reader.onload
        } // for
    };

    render() {
        const { configCustom, t, value, icon } = this.props;
        const config = {
                ...this.props
            },
            configNew = configCustom;
        if (config.configCustom) {
            delete config.configCustom;
        }

        let mapSubject = '',
            mapIsRequired = false,
            mapValid = '',
            mapIsSubject = false,
            mapIcon = {};

        if (configNew && typeof configNew === 'object' && !Array.isArray(configNew)) {
            const { isSubject, subject, isRequired, valid } = configNew;
            if (subject) {
                mapSubject = subject;
            }
            if (typeof isRequired === 'boolean') {
                mapIsRequired = isRequired;
            }
            if (valid) {
                mapValid = valid;
            }
            if (typeof isSubject === 'boolean') {
                mapIsSubject = isSubject;
            }
        }

        if (icon) {
            mapIcon.icon = icon;
        }

        return (
            <div className="module inputForm">
                <Form.Field className="formField fileType">
                    {mapIsSubject && (
                        <div className="labelInput">
                            <p className="subject">{mapSubject}</p>
                            {mapIsRequired === true && <p className="required">*</p>}
                        </div>
                    )}

                    <div className="boxInputUploadFile">
                        <div className="inputBox">
                            <Input disabled className="inputFile" fluid value={value} {...mapIcon} />
                        </div>
                        <div className="actionBox">
                            <Button className="btn add baseBtn" onClick={this.focusInput}>
                                {t('button.selectFile')}
                            </Button>
                        </div>
                    </div>

                    <span className="hidePicker">
                        <input ref={this.refInputFile} type="file" onChange={this.handleChangeImage} />
                    </span>
                </Form.Field>
                {mapValid && <p className="textValid">{mapValid}</p>}
            </div>
        );
    }
}

export const FieldInput = FormInput;
export const FieldTextArea = FormTextArea;
export const FieldDropdown = FormDropdown;
export const FieldCheckbox = FormCheckbox;
export const FieldLabelInput = LabelInput;
export const FieldBoxInput = BoxInput;
export const FieldDatePicker = FormDatePicker;
export const FieldTimePicker = FormTimePicker;
export const FieldBoxHeaderTab = BoxHeaderTab;
export const FieldInputHtml = FormInputHtml;
export const FieldInputFile = translate(FormInputFile);
