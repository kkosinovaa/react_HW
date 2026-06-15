import {createBrowserRouter, RouterProvider} from "react-router-dom";
import App from "./App.tsx";
import {UsersPage} from "./pages/UsersPage.tsx";
import {createRoot} from "react-dom/client";

export const routes = createBrowserRouter([
    {
        path: "/", element: <App/>, children: [
            {path: 'users', element: <UsersPage/>}
        ]
    }
])

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={routes} />
);