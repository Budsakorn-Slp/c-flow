/* eslint-disable jsx-a11y/alt-text */
import React from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
class TextEditor extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            toolbarOptions: [
                ['bold', 'italic', 'underline', 'strike'], // toggled buttons
                ['blockquote', 'code-block'],

                [{ header: 1 }, { header: 2 }], // custom button values
                [{ list: 'ordered' }, { list: 'bullet' }],
                [{ script: 'sub' }, { script: 'super' }], // superscript/subscript
                [{ indent: '-1' }, { indent: '+1' }], // outdent/indent
                [{ direction: 'rtl' }], // text direction

                [{ size: ['small', false, 'large', 'huge'] }], // custom dropdown
                [{ header: [1, 2, 3, 4, 5, 6, false] }],

                [{ color: [] }, { background: [] }], // dropdown with defaults from theme
                [{ font: [] }],
                [{ align: [] }],
                ['image'], // Add the 'image' button to the toolbar
                ['clean'] // remove formatting button]
            ]
        }
    }
    
    onChange = (editorState) => {
        const { name } = this.props
        this.props.onChangeEditor(editorState, name)
    }
    render() {
        const { value, disabled, name, title } = this.props
        console.log('111', title)
        return (
            <React.Fragment>
                <div>
                    <label>{title}</label>
                    <ReactQuill 
                    theme="snow" 
                    value={value} 
                    onChange={this.onChange} 
                    readOnly={disabled} 
                    name={name}
                    modules={{ ...this.modules, toolbar: this.state.toolbarOptions }}
                    />
                </div>
            </React.Fragment>
        )
    }
}

TextEditor.default = {}
export default TextEditor
