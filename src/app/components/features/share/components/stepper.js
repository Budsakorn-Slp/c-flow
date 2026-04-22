import React from 'react'
import dayjs from 'dayjs'
class Stepper extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            progress: []
        }
    }
    setColorMainProgress = (value) => {
        if (value.isAccept) {
            return 'bg-green-200'
        } else if (value.isReject) {
            return 'bg-red-200'
        } else {
            return 'bg-gray-200'
        }
    }
    setColorDot = (isSuccess) => {
        if (isSuccess) {
            return 'bg-green-300 text-green-600'
        } else {
            return 'bg-gray-300 text-gray-600'
        }
    }
    render() {
        const { stepFlow, type } = this.props
        return (
            <React.Fragment>
                {/* stepper only Flow */}
                <div class="flex flex-col items-center justify-center w-full container-tab-select bg-gray-100 text-gray-800 p-10">
                    <div class="flex flex-col flex-grow w-full bg-white shadow-xl rounded-lg overflow-hidden">
                        <div class="flex flex-col flex-grow h-0 p-4 overflow-auto w-full">
                            <div className="block mt-4">
                                <ol className="relative text-gray-500 ">
                                    {type === 'approval' &&
                                        stepFlow &&
                                        stepFlow.length > 0 &&
                                        stepFlow.map((val) => {
                                            return (
                                                <li className="mb-10 flex items-center relative z-20">
                                                    <span
                                                        className={`flex items-center justify-center w-16 h-16  rounded-full -left-4 ring-4 ring-white ${this.setColorMainProgress(
                                                            val
                                                        )}`}
                                                    >
                                                        {val.isAccept && (
                                                            <svg
                                                                aria-hidden="true"
                                                                className="w-10 h-10 text-green-500 "
                                                                fill="currentColor"
                                                                viewBox="0 0 20 20"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                            >
                                                                <path
                                                                    fill-rule="evenodd"
                                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                                    clip-rule="evenodd"
                                                                ></path>
                                                            </svg>
                                                        )}

                                                        {val.isReject && (
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                width="16"
                                                                height="16"
                                                                className="w-10 h-10 text-red-600 "
                                                                fill="currentColor"
                                                                viewBox="0 0 16 16"
                                                            >
                                                                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
                                                            </svg>
                                                        )}
                                                        {!val.isAccept && !val.isReject && (
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                width="16"
                                                                height="16"
                                                                fill="currentColor"
                                                                viewBox="0 0 16 16"
                                                            >
                                                                <path d="M2 1.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-1v1a4.5 4.5 0 0 1-2.557 4.06c-.29.139-.443.377-.443.59v.7c0 .213.154.451.443.59A4.5 4.5 0 0 1 12.5 13v1h1a.5.5 0 0 1 0 1h-11a.5.5 0 1 1 0-1h1v-1a4.5 4.5 0 0 1 2.557-4.06c.29-.139.443-.377.443-.59v-.7c0-.213-.154-.451-.443-.59A4.5 4.5 0 0 1 3.5 3V2h-1a.5.5 0 0 1-.5-.5zm2.5.5v1a3.5 3.5 0 0 0 1.989 3.158c.533.256 1.011.791 1.011 1.491v.702c0 .7-.478 1.235-1.011 1.491A3.5 3.5 0 0 0 4.5 13v1h7v-1a3.5 3.5 0 0 0-1.989-3.158C8.978 9.586 8.5 9.052 8.5 8.351v-.702c0-.7.478-1.235 1.011-1.491A3.5 3.5 0 0 0 11.5 3V2h-7z" />
                                                            </svg>
                                                        )}
                                                    </span>
                                                    <div className="ml-2">
                                                        <h3 className="text-xl font-semibold  leading-tight">{val.user.fullNameEN}</h3>
                                                        <h4 className="text-lg font-semibold  leading-tight text-orange-500">
                                                            {val.delegateToUser ? '(Delegate ' + val.delegateToUser.fullNameEN + ')' : ''}
                                                        </h4>
                                                        <p className="text-lg">{val.rejectReason ? val.rejectReason : ''}</p>
                                                    </div>
                                                </li>
                                            )
                                        })}
                                    {type === 'actionLog' &&
                                        stepFlow &&
                                        stepFlow.length > 0 &&
                                        stepFlow.map((val) => {
                                            return (
                                                <li className="mb-10 flex items-center relative z-20">
                                                    <span
                                                        className={`flex items-center justify-center w-16 h-16  rounded-full -left-4 ring-4 ring-white bg-gray-200`}
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="16"
                                                            height="16"
                                                            fill="currentColor"
                                                            class="bi bi-clock"
                                                            viewBox="0 0 16 16"
                                                        >
                                                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z" />
                                                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
                                                        </svg>
                                                    </span>
                                                    <div className="ml-2">
                                                        <h3 className="text-xl font-semibold">{val.actionStatus ? val.actionStatus : ''}</h3>
                                                        <p className="text-lg">
                                                            {val.createBy.fullNameEN} (
                                                            {dayjs(val.createDateTime).format('DD-MM-YYYY, HH:mm:ss')})
                                                        </p>
                                                        <p className="text-lg">{val.message ? `${val.message}` : ''}</p>
                                                    </div>
                                                </li>
                                            )
                                        })}
                                    <div className="w-2 h-full bg-gray-500 absolute top-0 left-[18px] z-10 "></div>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

Stepper.default = {}
export default Stepper
