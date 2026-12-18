import { useState } from "react";

function Counter() {
    // let count = 0;
    const [count, setCount] = useState(0);
    console.log("Counter rendered, count=", count);

    // function handleClick() {
    //     count = count +1;
    //     console.log("Count is now:", count);
    // }

    return (
        <div className="playground">
            <p>Patients waiting: {count}</p>
            <button type="button" className="btn" onClick={() => setCount(count+1)}>
                Add Patient
            </button>
        </div>
    )

}

export default Counter;