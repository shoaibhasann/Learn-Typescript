function wrapInArray<T>(item: T): T[] {
    return [item];
}

wrapInArray("Shoaib Hasan");
wrapInArray(23);
wrapInArray({ username: "shoaib.hasann" });

function pair<A,B>( a: A, b: B) : [A, B] {
    return [a, b];
}

pair("masala tea", "lemon tea");
pair("Ginger Tea", { flavour: "Ginger" });

// jis type ka box define kronge uski content value usi type ki hogi 
// we're creating generic interfaces here
interface Box<T> {
    content: T
}

const numberBox : Box<number> = { content: 10 };
const numberBoxCup : Box<string> = { content: "10"};

interface ApiPromise<T> {
    status: number,
    data: T,
    timeToComplete: Date
}

const res: ApiPromise<{ flavour: string }> = {
    status: 200,
    data: { flavour: "masala "},
    timeToComplete: new Date(Date.now())
}

