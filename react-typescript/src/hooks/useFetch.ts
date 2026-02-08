import { useState } from "react";

interface FetchState<T> {
    data: T | null;
    loading: boolean;
    error: string | object | null
}

export function useFetch<T> (url: string) : FetchState<T> {

    const [state, setState] = useState<FetchState<T>>({
        data: null,
        loading: true,
        error: null
    });

    // useEffect to make fetch request automatic on every render

    return state;


}