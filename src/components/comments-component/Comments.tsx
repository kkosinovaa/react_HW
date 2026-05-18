import type {CommentsModel} from "../../models/CommentsModel.ts";
import {useState, useEffect} from "react";
import {loadComments} from "../../service/api.ts";
import {Comment} from "../comment-component/Comment.tsx";

export const CommentsComponent = () => {
    const [comments, setComments] = useState<CommentsModel[]>([]);

    useEffect(() => {
        loadComments().then(response => setComments(response));
    },[]);

    return (
        <div className='comments-block'>
            {
                comments.map((comment) => <Comment key={comment.id} comment={comment} />)
            }
        </div>
    )
}