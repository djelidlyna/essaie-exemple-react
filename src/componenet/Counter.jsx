import { useState } from 'react';
import '../App.css';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter-container">
            <h2 className="counter-display">Counter: {count}</h2>
            <div className="button-group">
                <button 
                    className="counter-button increment" 
                    onClick={() => setCount(count + 1)}
                >
                    Increment
                </button>
                <button 
                    className="counter-button decrement" 
                    onClick={() => setCount(count - 1)}
                >
                    Decrement
                </button>
                <button 
                    className="counter-button reset" 
                    onClick={() => setCount(0)}
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default Counter;