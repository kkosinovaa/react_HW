import {RouterProvider} from "react-router-dom";
import {createRoot} from "react-dom/client";
import {routes} from "./router/router.tsx";

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={routes} />
);