import axios, { type AxiosResponse } from "axios";
import type { AxiosError } from "axios";

interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

const fetchData = async () : Promise<Todo | undefined | AxiosError> => {
    try {
        const response : AxiosResponse<Todo> = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
        const result = response.data;
        console.log("Api Response", result);
        return result;
    } catch (err) {
        if(axios.isAxiosError(err)){
            console.error("Error while fetching data: ", err);
            if(err.response){
                console.error("error response status: ", err.response.status);
                console.error("error response status text:", err.response.statusText);
            }
        }
    }
}




