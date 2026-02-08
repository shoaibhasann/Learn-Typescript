class Chai {
    flavour: string;
    price: number;

    constructor(flavour: string, price: number){
        this.flavour = flavour;
        this.price = price;
    }
}

const masalaChai = new Chai("Masala Chai", 99);

console.log("Chai description", masalaChai);

class User {
    static userCounts: number = 1;
    protected userId: string = "6adbakl304934";
    private token: string = "bearertoken3493940";
    public isLoggedIn: boolean = true;
    #walletBalance: number = 1999; // this is also private data member prefix with hash
    readonly sessionToken: string =  "somenewtoken434394"; // read-only props


    // gettter function to get user id
    // protected data members accesible in the class and in the inherited class only
    getUserId(){
        return this.userId;
    }

    // you can't access private data member outside the class so we making gettter function
    getToken(){
        return this.token;
    }

    loggedOut(){
        this.isLoggedIn = false;
        this.token = "";
    }

    getWalletBalance(){
        return this.#walletBalance;
    }

    setWalletBalance(balance: number) : number {
        this.#walletBalance = balance;
        return this.#walletBalance;
    }

    getSessionToken(){
        return this.sessionToken;
    }
}

const u1 = new User();
u1.getUserId();
u1.getToken();
u1.getWalletBalance();
u1.getSessionToken();


// abstract classes just used to get a blueprint we usually don't create objects from it
abstract class Address {
    abstract line1: string;
    abstract line2: string;
    abstract city: string;
    abstract pincode: number;
    abstract state: string;
    abstract country: string;
}

// Checkout class using blueprint of Address class as an abstract
class Checkout implements Address {
    line1: string;
    line2: string;
    city: string;
    pincode: number;
    state: string;
    country: string;

    constructor(line1: string, line2: string, city: string, pincode: number, state: string, country: string) {
        this.line1 = line1;
        this.line2 = line2;
        this.city = city;
        this.pincode = pincode;
        this.state = state;
        this.country = country;
    }
}

