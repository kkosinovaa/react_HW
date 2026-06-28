import {useContext} from "react";
import {MyContext} from "../context/MyContextProvider.tsx";
import "../styles/AA.css";
export const AA = () => {
    const {theme} = useContext(MyContext);
    return (
        <div className={theme}>
            this is AA component
            Theme: {theme}
        </div>
    );
};