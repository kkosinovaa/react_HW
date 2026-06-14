import './App.css'

import {Menu} from './components/Menu.tsx'
import {Outlet} from "react-router-dom";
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
