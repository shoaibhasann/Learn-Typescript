function getChai(kind: string | number){
    if(typeof kind === "string"){
        return `Making ${kind} chai...`
    }

    return `Chai order: ${kind}`
}

function serveChai(msg?: string){
    if(msg){
        return `Serving ${msg}`;
    }

    return `Serving default message`;
}

function orderChai(size: "small" | "medium" | "large" | number){
    if(size === "small"){
        return `Serving cutting chai`
    }

    if(size === "medium" || size === "large"){
        return `Serving extra size chai`
    }

    return `chai order #${size}`;
}

class kulhadChai{
    serve(){
        return `Serving kulhad chai`;
    }
}

class CuttingChai{
    serve(){
        return `Serving cutting chai`
    }
}

function serve(chai: kulhadChai | CuttingChai){
    if(chai instanceof kulhadChai){
        return chai.serve();
    }
}

// custom data-type
type ChaiOrder = {
    type: string,
    sugar: number
}

function isChaiOrder(obj: any) : obj is ChaiOrder {
    return(
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )
}

function serveOrder(item: ChaiOrder | string){
    if(isChaiOrder(item)){
        return `serving ${item.type} chai with ${item.sugar} sugar.`
    }

    return `serving custom chai: ${item}`;
}

type MasalaChai = {
    type: "Masala Chai",
    spiceLevel: number
}

type GingerChai = {
    type: "Ginger Chai",
    strength: number
}

type ElaichiChai = {
    type: "Elaichi Chai",
    aroma: number

}

type Chai = MasalaChai | GingerChai | ElaichiChai;

function prepChai(order: Chai){
    switch (order.type) {
        case "Masala Chai":
            return `Masala Chai`
            break;
        
        case "Ginger Chai":
            return `Ginger Chai`
            break;
        
        case "Elaichi Chai":
            return `Elaichi Chai`
            break;
    }
}

function isStringArray(arr: unknown) : arr is string[]{
    
}