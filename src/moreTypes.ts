let response: any = "23";

// force or implicit type conversion or assertion 
let numericLength: number = (response as string).length;

// type

type Address = {
    line1: string,
    line2: string,
    pincode: number,
    city: string,
    state: string,
    country: string
}

type User = {
    username: string,
    password: string,
    isLoggedIn: boolean,
    addresses: Address[]
}

interface Product {
    productId: string,
    title: string,
    slug: string,
    image: {
        secure_url: string,
        public_id: string
    },
    stock: number,
    price: number
}

// interface
interface Cart {
    items: Product[],
    subtotal: number,
    shippingCharges: number,
    total: number
}

// implementing partially typed
const wishlistItem = (item: Partial<Product>) => {
    console.log("Creating wishlist items: ", item);
}

// Here we're using partial props of product in wishlist items
wishlistItem({
    productId: "4934ijfkdfjakl",
    title: "Lily Earrings",
    image: {
        public_id: "834ui_834u834",
        secure_url: "https://demolink.com"
    },
    stock: 10,
    price: 999
});

type ChaiOrder = {
    name?: string,
    quantity?: number
}

// Here we're implementing required typed in optional types
// Required matlab properties chahiye hi chahiye chahe wo define as optional props huyi ho
const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order)
}

placeOrder({name: "Masala Chai", quantity: 10});

type Chai = {
    name: string,
    price: number,
    isHot: boolean,
    ingredients: string[]
}

// yha ham pick kr rhe jo props jinse hame kaam h
type BasicChai = Pick<Chai, "name" | "price">;

const chaiInfo: BasicChai = {
    name: "Lemon Tea",
    price: 30
}

type ChaiNew = {
    name: string,
    price: number,
    isHot: boolean,
    secretIngredients: string
}

type PublicChai = Omit<ChaiNew, "secretIngredients">