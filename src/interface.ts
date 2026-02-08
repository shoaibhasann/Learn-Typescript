interface Task {
    readonly taskId: string,
    title: string,
    description: string,
    isCompleted: boolean,
}

const t1: Task = {
    taskId: "934893",
    title: "Go to Gym",
    description: "Today i have to go with push day",
    isCompleted: false
}

console.log(t1);

interface DiscountCalculator {
    (price: number): number
}

// using 50% discount using the interface we can't implement functions directly
// in the interfaces 
// we can only implements the signatures of functions
const apply50 : DiscountCalculator = (p) => p * 0.5;

interface TeaMachine {
    start(): void // this is start function which isn't return anything
    stop(): void
}

const machine: TeaMachine = {
    start: () => {
        console.log("Starting the machine")
    },

    stop: () => {
        console.log("Stopping the machine")
    }
}

machine.start();

// stoping the machine after 1 second
setTimeout(() => {
    machine.stop();
}, 1000);

interface ChaiRatings {
    [flavour: string]: number;
}

const ratings : ChaiRatings = {
    masala: 4.5,
    ginger: 4.3
}

interface User {
    name: string;
}

interface User {
    username: string;
}

// this is an example of merging of two interfaces "User"
const u1 : User = {
    name: "Shoaib Hasan",
    username: "shoaib.hasann"
}

// extending interfaces
interface A {a: string};
interface B {b: string};

interface C extends A, B {}