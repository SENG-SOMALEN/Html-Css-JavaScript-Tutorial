import { useState } from "react"

const CounterState = () => {
    const [counter, setCounter] = useState(0);
    const increase = ()=> {
        setCounter(counter + 5)
    }
    const decrease = ()=> {
        if (counter > 0) {
            decrease(counter - 5)
            alert("Counter cannot be negative")
        }
    }
    const reset = ()=> {
        setCounter(0)
    }
    return (
        <div className="container">
            <h1>Counter Number testing</h1>
            <p>Value {counter}</p>
            <div>Message:{counter > 10 && <span>WOW big Number!🫨</span> }</div>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default CounterState