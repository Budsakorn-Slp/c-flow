import React from 'react';

class Announce extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            activeItem: 'home'
        };
    }

    render() {
        let announceList = [
            {
                nameTH: 'เมนู 1',
                nameEN: 'menu 1',
                isNew: true
            },
            {
                nameTH: 'เมนู 2',
                nameEN: 'menu 2',
                isNew: true
            },
            {
                nameTH: 'เมนู 3',
                nameEN: 'menu 3'
            },
            {
                nameTH: 'เมนู 4',
                nameEN: 'menu 4'
            },
            {
                nameTH: 'เมนู 5',
                nameEN: 'menu 5'
            },
            {
                nameTH: 'เมนู 6',
                nameEN: 'menu 6'
            }
        ];
        return (
            <React.Fragment>
                <div>
                    <div className="flex justify-between">
                        <h1> Announcement</h1>
                        <div className="underline">See All</div>
                    </div>
                    <div className="flex w-full justify-start py-6 flex-col">
                        {announceList.length > 0 &&
                            announceList.map((menu, i) => {
                                return (
                                    <div key={i} className="relative">
                                        <div className="w-full border rounded-md px-4 py-4 truncate mb-2">
                                            {menu.isNew && <span className="annoubementAlertNew px-2 rounded-md mr-2">New</span>}
                                            <span className="">{menu.nameEN}</span>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default Announce;
