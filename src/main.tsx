import {createRoot} from 'react-dom/client'
import './index.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {UserComponent} from "./components/UserComponent.tsx";
import {PostsComponent} from "./components/PostsComponent.tsx";
import {CommentsComponent} from "./components/CommentsComponent.tsx";
import {MessagesComponent} from "./components/MessagesComponent.tsx";
import App from "./App.tsx";
import {JSONplaceholderComponent} from "./components/JSONplaceholderComponent.tsx";
import {DummyJSONComponent} from "./components/DummyJSONComponent.tsx";


createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />}>
                <Route path="users" element={<UserComponent />}>
                    <Route
                        path="jsonplaceholder"
                        element={<JSONplaceholderComponent />}
                    />
                    <Route
                        path="dummyjson"
                        element={<DummyJSONComponent />}
                    />
                </Route>

                <Route path="posts" element={<PostsComponent />}>
                    <Route
                        path="jsonplaceholder"
                        element={<JSONplaceholderComponent />}
                    />
                </Route>

                <Route path="messages" element={<MessagesComponent />}>
                    <Route
                        path="dummyjson"
                        element={<DummyJSONComponent />}
                    />
                </Route>

                <Route path="comments" element={<CommentsComponent />}>
                    <Route
                        path="jsonplaceholder"
                        element={<JSONplaceholderComponent />}
                    />
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
);