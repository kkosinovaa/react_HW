import React from 'react';
import {Outlet} from "react-router-dom";
import {Menu} from "./components/menu/menu.tsx";

const App: React.FC = () => {
    return (
        <>
            <Menu/>
            <Outlet/>

        </>
    );
};

export default App;