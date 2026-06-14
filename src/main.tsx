
import './index.css'
import App from './App.tsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import {createRoot} from "react-dom/client";
import {UsersComponent} from "./components/UsersComponent.tsx";
import {PostsComponent} from "./components/PostsComponent.tsx";
import {CommentsComponent} from "./components/CommentsComponent.tsx";
import {ProductsComponent} from "./components/ProductsComponent.tsx";


const routes = createBrowserRouter([
    {path: '/', element: <App/>, children: [
            {path: 'users', element: <UsersComponent/>},
            {path: 'posts', element: <PostsComponent/>},
            {path: 'comments', element: <CommentsComponent/>},
            {path: 'products', element: <ProductsComponent/>},
        ]}
])
createRoot(document.getElementById('root')!).render(
    <RouterProvider router={routes}/>
)
