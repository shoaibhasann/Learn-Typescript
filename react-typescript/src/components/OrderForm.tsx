import React, { useState, type FormEvent } from "react"

interface OrderFormProps {
    onSubmit(order: { name: string; cups: number }): void
}


export default function OrderForm({ onSubmit }: OrderFormProps) {
    const [name, setName] = useState<string>("Masala Chai");
    const [cups, setCups] = useState<number>(1);

    const handleSubmit = (event : React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit({
            name,
            cups
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="Name">
                    Chai Name:
                </label>
                <input value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setName(e.target.value);
                }} name="Name" type="text" />
            </div>
            <div>
                <label htmlFor="Cups">
                    Cups: 
                </label>
                <input value={cups} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {
                    setCups(Number(e.target.value));
                }} type="number" name="Cups" />
            </div>
            <button type="submit">Order Chai</button>
        </form>
    )
}