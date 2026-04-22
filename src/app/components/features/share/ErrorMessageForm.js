import React from 'react';

const ErrorMessageForm = (props) => {
    const { message } = props;
    let setMessage = 'Required!';
    if (typeof message === 'string' && message !== '') {
        setMessage = message;
    }
    return (
        <div>
            <p style={{ color: '#db2828', textAlign: 'center' }}>{setMessage}</p>
        </div>
    );
};

export default ErrorMessageForm;
