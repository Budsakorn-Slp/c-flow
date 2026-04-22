import React from 'react'
import { configVersion } from '../../../../constant'
class LogoComp extends React.Component {
    constructor(props) {
        super(props)

        this.state = {}
    }
    render() {
        return (
            <React.Fragment>
                <div>
                    <div className="w-full space-x-3 max-w-xs container-logo-wrap">
                        <div className="w-[32px] relative">
                            <div className="bg-[#4879ed] text-white  rounded-t-xl rounded-r-xl flex justify-end  items-center px-2  message-box-logo">
                                <p className="!font-mono text-4xl font-bold text-white drop-shadow-lg">C</p>
                            </div>
                        </div>
                        <p className="mt-2 font-extrabold !text-2xl !text-black !drop-shadow-2xl tracking-wider">FLOW</p>
                        <div className='text-base absolute bottom-1 left-1'>{configVersion}</div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

LogoComp.default = {}
export default LogoComp
