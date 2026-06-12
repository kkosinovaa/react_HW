import './App.css'
import "./components/comment-component/Comment.css"
import "./components/comments-component/Comments.css"
import './service/api.ts'
import {ProductsComponent} from "./components/comments-component/Posts.tsx";
function App() {
    return (
        <>
            <ProductsComponent/>
        </>
    )
}

export default App
