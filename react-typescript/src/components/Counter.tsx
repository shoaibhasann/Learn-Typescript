import { useState } from "react"

export default function Counter(){
    const [cupCount, setCupCount] = useState<number>(0);
    return (
        <div>
            <p>Cups Ordered Today: {cupCount} 🍵</p>
            <button onClick={() => setCupCount((prev) => prev + 1)}>Order Chai</button>
        </div>
    )
}