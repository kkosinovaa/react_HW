import './App.css'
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
