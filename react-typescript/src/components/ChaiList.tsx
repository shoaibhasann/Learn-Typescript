import type { Chai } from "../types"

interface ChaiListProp {
    items: Chai[]
}

export default function ChaiList({ items }: ChaiListProp){
    return (
        <div>
            {items.map((chai, index) => (
                <div key={index}>
                    <p>Name: {chai.name}</p>
                    <p>Price: {chai.price}</p>
                    <p>isSpecial: {chai.isSpecial}</p>
                </div>
            ))}
        </div>
    )
}