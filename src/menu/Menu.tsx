import {Link} from "react-router-dom";
import './Menu.css'

export const Menu = () => {
    return (
        <div className="menu">
            <Link to='/users'>Users</Link>
            <Link to='/posts'>Posts</Link>
            <Link to='/comments'>Comments</Link>
            <Link to='/complex'>Complex</Link>
        </div>
    );
};