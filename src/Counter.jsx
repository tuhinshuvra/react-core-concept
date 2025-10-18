import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);

    const addCount = () => {
        const val = count + 5;
        setCount(val)
    }

    return (
        <div>
            <h3>Hari OM</h3>
            <h4>Count: {count}</h4>
            <button onClick={addCount}>Click Me</button>

        </div>

    )
}