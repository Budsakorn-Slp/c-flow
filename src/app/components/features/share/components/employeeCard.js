import React from 'react';

class EmployeeCard extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            depatranprop: '',
            depaprop: '',
            date: '',
            checkedForm: false,
            username: '',
            file: [],
            dataFile: []
        };
    }
    render() {
        return (
            <React.Fragment>
                <div>
                    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow ">
                        <img className="rounded-t-lg" src="/assets/images/bg-mountain.jpg" alt="" />
                        <div className="p-5">
                            <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">Konlakarn Buapian (Bas)</h3>
                            <p className="mb-3 text-xl font-normal text-gray-700 ">Develper</p>
                            <div>Social Icon coming soon...</div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

EmployeeCard.default = {};
export default EmployeeCard;
