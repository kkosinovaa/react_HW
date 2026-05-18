import {useEffect, useState} from "react";
import type {TodoModel} from "../../models/TodoModel.ts";
import {loadTodos} from "../../service/api.ts";
import {Todo} from "../todo-component/todo.tsx";

export const TodosComponent = () => {
    const [todos, setTodos] = useState<TodoModel[]>([]);
    useEffect(() => {
        loadTodos().then(value => setTodos(value));
    }, []);

    return (
        <div className="todos-component">
            {todos.map(todo => <Todo todo={todo} key={todo.id}/>)
            }        </div>
    )
}