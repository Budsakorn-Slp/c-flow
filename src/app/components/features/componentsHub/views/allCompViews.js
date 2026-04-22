import React from 'react';
import { translate } from 'react-switch-lang';
import EmployeeCard from '../../share/components/employeeCard';
import Stepper from '../../share/components/stepper';
import AnnounceCard from '../../share/components/announceCard';
import ButtonComp from '../../share/components/button';
import ProfileUser from '../../share/components/profile';
class AllCompViews extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: ''
        };
    }

    render() {
        return (
            <React.Fragment>
                <div className="">
                    {/* Employee Card */}
                    <h2 className="text-2xl font-bold">User Card</h2>
                    <EmployeeCard />
                    <hr className="my-8" />
                    {/* Stepper */}
                    <h2 className="text-2xl font-bold">Stepper</h2>
                    <Stepper />
                    <hr className="my-8 mt-16" />
                    {/* Announce Card */}
                    <h2 className="text-2xl font-bold">Announce Card</h2>
                    <AnnounceCard />
                    <hr className="my-8" />
                    {/* ButtonComponents */}
                    <h2 className="text-2xl font-bold">Button components</h2>
                    <ButtonComp />
                    <hr className="my-8" />
                    {/* ButtonComponents */}
                    <h2 className="text-2xl font-bold">Profile user </h2>
                    <ProfileUser />
                </div>
            </React.Fragment>
        );
    }
}
export default translate(AllCompViews);
