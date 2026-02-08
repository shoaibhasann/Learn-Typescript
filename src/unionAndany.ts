let subs: number | string = "1M";

// user-defined data types🔥
let apiRequestStatus: "pending" | "success" | "error" = "pending";

let seatType: "aisle" | "window" | "middle" = "aisle";

const orders = ["10", "34", "39", "23"];

let currentOrder: string | undefined;

for(const order of orders){
    if(order === "39"){
        currentOrder = order;
        break;
    }
}

console.log(currentOrder);

