import React, { Component } from 'react'
import { Input } from 'semantic-ui-react'

class FormInput extends Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        return (
            <div>
                {/* Form ของหน้า หัวข้อเมนูเอกสาร  เอกสารตัดทรัพย์สิน*/}
                <Input placeholder="test input"></Input>
            </div>
        )
    }
}
export default FormInput
