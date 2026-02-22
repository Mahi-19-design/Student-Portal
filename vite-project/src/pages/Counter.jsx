import React, { useState } from 'react';

const Counter = () => {
    const [value, setValue] = useState(0);

    const handleIncrement = () => {
        setValue(prev => prev + 1);
    };

    const handleDecrement = () => {
        setValue(prev => (prev > 0 ? prev - 1 : 0));
    };

    const handleReset = () => {
        setValue(0);
    };

    return (
        <div className="page-container counter-container">
            <h1 className="page-title">Counter</h1>

            <div className={`counter-value ${value === 0 ? 'zero' : 'positive'}`}>
                {value}
            </div>

            <div className="counter-controls">
                <button onClick={handleIncrement} className="btn-counter btn-inc">
                    Increment
                </button>
                <button onClick={handleDecrement} className="btn-counter btn-dec">
                    Decrement
                </button>
                <button onClick={handleReset} className="btn-counter btn-reset">
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Counter;
