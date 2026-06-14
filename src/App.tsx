import './App.css'
import {Outlet} from "react-router-dom";
import {Menu} from "./components/Menu.tsx";

function App() {
    return (
        <>
            <Menu/>
            this is app
            <Outlet/>
        </>
    )
}

export default App
