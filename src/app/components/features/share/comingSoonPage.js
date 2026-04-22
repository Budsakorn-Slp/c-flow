import React from 'react';

class ComingSoonPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            activeItem: 'home'
        };
    }
    homepage = () => {
        this.props.backHomePage()
    }
    render() {
        return (
            <React.Fragment>
                <div className="h-full relative">
                    <div className="flex justify-center items-center flex-col h-full mt-28">
                        <div className="content-coming-page">
                            <h2 className="!mt-0 !mb-0">Coming Soon...</h2>
                            <h2 className="!mb-0 !mt-0">Coming Soon...</h2>
                        </div>
                        <div className="detail-coming mt-20">
                            <h3>We're coming soon! We're working hard for the best experience!</h3>
                        </div>
                        <div>
                            <button onClick={this.homepage} className='bg-slate-600 !mt-16 baseBtn !text-white'>Home Page</button>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export default ComingSoonPage;
