import {Link} from "react-router-dom";

import "./style.css"

export const Menu = () =>
    <ul>
        <li>
            <Link to={'users'}>Users</Link>
            <Link to={'posts'}>Posts</Link>
            <Link to={'comments'}>Comments</Link>
            <Link to={'products'}>Products</Link>
        </li>
    </ul>