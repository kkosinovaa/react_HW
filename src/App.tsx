import './App.css'
import "./components/comment-component/Comment.css"
import "./components/comments-component/Comments.css"
import './service/api.ts'
import {PostsComponent} from "./components/comments-component/Posts.tsx";
function App() {
    return (
        <>
            <PostsComponent/>
        </>
    )
}

export default App
