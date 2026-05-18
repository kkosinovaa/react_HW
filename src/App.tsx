import './App.css'
import "./components/todo-component/Todo.css"
import "./components/todos-component/todos.css"
import './service/api.ts'
import {TodosComponent} from "./components/todos-component/Todos.tsx";
function App() {
    return (
        <>
            <TodosComponent/>
        </>
    )
}

export default App
