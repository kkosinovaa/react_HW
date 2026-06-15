import {createRoot} from 'react-dom/client'
import './index.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {UserComponent} from "./components/UserComponent.tsx";
import {PostsComponent} from "./components/PostsComponent.tsx";
import {CommentsComponent} from "./components/CommentsComponent.tsx";
import App from "./App.tsx";
import {JSONPlaceholderUsers} from "./API-Components/JSONPlaceholderUsers.tsx";
import {JSONPlaceholderPosts} from "./API-Components/JSONPlaceholderPosts.tsx";
import {JSONPlaceholderComments} from "./API-Components/JSONPlaceholderComments.tsx";
import {DummyJsonUsers} from "./API-Components/DummyJSONUsers.tsx";
import {DummyJsonPosts} from "./API-Components/DummyJsonPosts.tsx";
import {DummyJsonComments} from "./API-Components/DummyJsonComments.tsx";


createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />}>
                <Route path="users" element={<UserComponent />}>
                    <Route
                        path="jsonplaceholder"
                        element={<JSONPlaceholderUsers />}
                    />
                    <Route
                        path="dummyjson"
                        element={<DummyJsonUsers />}
                    />
                </Route>

                <Route path="posts" element={<PostsComponent />}>
                    <Route
                        path="jsonplaceholder"
                        element={<JSONPlaceholderPosts />}
                    />
                    <Route
                        path="dummyjson"
                        element={<DummyJsonPosts/>}
                    />
                </Route>

                <Route path="comments" element={<CommentsComponent />}>
                    <Route
                        path="jsonplaceholder"
                        element={<JSONPlaceholderComments/>}
                    />
                    <Route
                        path="dummyjson"
                        element={<DummyJsonComments />}
                    />
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
);