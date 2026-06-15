import { Link } from "react-router-dom";
import './style.css'
export const Menu = () => (
    <ul>
        <li><Link to="/users">Users</Link></li>
        <li><Link to="/posts">Posts</Link></li>
    </ul>
);