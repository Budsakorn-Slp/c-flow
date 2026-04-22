import React from 'react';
import { translate } from 'react-switch-lang';

class ViewNotFound extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            countdown: 3
        };
    }

    toHome = () => {
        window.location.replace(`/home`);
    };

    componentDidMount = () => {
        let { countdown } = this.state;
        setInterval(() => {
            countdown = countdown - 1;
            this.setState({ countdown: countdown });
            countdown === 0 && this.toHome()
        }, 1000);
    };

    render() {
        const { t } = this.props;
        let { countdown } = this.state;
        return (
            <div>
                <div className="h-screen w-full flex flex-col justify-center items-center bg-[#1A2238]">
                    <div className="flex flex-col justify-center items-center relative">
                        <h1 className="text-[14rem] font-extrabold text-white tracking-widest">404</h1>
                        <div className="bg-[#FF6A3D] py-2 px-2 text-xl rounded rotate-12 absolute bottom-[65px] font-bold ">{t('common.pageNotFound')}</div>
                    </div>
                    <div className="mt-6 flex flex-col items-center">
                        <button className="mt-5">
                            <a className="relative inline-block text-sm font-medium text-[#FF6A3D] group active:text-orange-500 focus:outline-none focus:ring">
                                <span className="absolute inset-0 transition-transform translate-x-0.5 translate-y-0.5 bg-[#FF6A3D] group-hover:translate-y-0 group-hover:translate-x-0"></span>

                                <span className="relative block px-8 py-3 bg-[#1A2238] border border-current font-2xl">
                                    <router-link to="/home">Go Home</router-link>
                                </span>
                            </a>
                        </button>
                        <p className="mt-4 text-white">{`${t('common.redirectPage')} ${countdown}`}</p>
                    </div>
                </div>
            </div>
        );
    }
}

export default translate(ViewNotFound);
