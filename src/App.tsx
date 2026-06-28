import type {IPost} from "./IPost.ts";
import {useFetch} from "./hooks/useFetch.tsx";

function App(){
    return (
        useFetch<IPost>("https://jsonplaceholder.typicode.com/posts")
    );
}

export default App;