import './App.css'
import "./components/comment-component/Comment.css"
import "./components/comments-component/Comments.css"
import './service/api.ts'
import {CommentsComponent} from "./components/comments-component/Comments.tsx";
function App() {
    return (
        <>
            <CommentsComponent/>
        </>
    )
}

export default App
