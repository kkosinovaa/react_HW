import { Link } from "react-router-dom";
import "./style.css";

export const Menu = () => {
    return (
        <nav>
            <ul className="menu">
                <li>
                    Users
                    <ul>
                        <li>
                            <Link to="/users/jsonplaceholder">
                                JSONPlaceholder
                            </Link>
                        </li>
                        <li>
                            <Link to="/users/dummyjson">
                                DummyJSON
                            </Link>
                        </li>
                    </ul>
                </li>

                <li>
                    Posts
                    <ul>
                        <li>
                            <Link to="/posts/jsonplaceholder">
                                JSONPlaceholder
                            </Link>
                        </li>
                    </ul>
                </li>

                <li>
                    Messages
                    <ul>
                        <li>
                            <Link to="/messages/dummyjson">
                                DummyJSON
                            </Link>
                        </li>
                    </ul>
                </li>

                <li>
                    Comments
                    <ul>
                        <li>
                            <Link to="/comments/jsonplaceholder">
                                JSONPlaceholder
                            </Link>
                        </li>
                    </ul>
                </li>
            </ul>
        </nav>
    );
};