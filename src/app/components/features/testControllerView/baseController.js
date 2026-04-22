import React from 'react'
import { translate } from 'react-switch-lang'

class BaseController extends React.Component {


    viewFn = (id) => {
        console.log("viewFn", id)
    }

    updateFn = (id) => {

    }

    deleteFn = () => {

    }
}

export default translate(BaseController)