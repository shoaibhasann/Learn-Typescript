interface ChaiCardProp {
    name: string;
    price: number;
    isSpecial?: boolean
}

export default function ChaiCard({ name, price, isSpecial = false }: ChaiCardProp) {
    return (
        <div>
            <h1>Name: {name}</h1>
            <p>Price: {price}</p>
            <p>{
                isSpecial && <span>Special*</span>
            }</p>
        </div>
    )
}