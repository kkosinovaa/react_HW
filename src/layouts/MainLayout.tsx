import {Outlet} from "react-router-dom";
import {Menu} from "../menu/Menu.tsx";

export const MainLayout = () => {
    return (
        <>
            <Menu/>
            <Outlet/>
        </>
    );
};