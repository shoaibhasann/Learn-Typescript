interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

const fetchData = async () : Promise<Todo | undefined> => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');

        if (!response.ok) {
            new Error(`HTTP Error: ${response.status}`);
        }

        const data : Todo = await response.json();
        console.log("Todo data: ", data);
        return data;
    } catch (err : any) {
        console.error("Error while fetching data: ", err);
    }

}