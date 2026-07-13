import {useAppDispatch, useAppSelector} from "../redux/store.ts";
import {useEffect} from "react";
import {commentsAction} from "../slices/CommentSlice.ts";

export const CommentsComponent = () => {
    const dispatch = useAppDispatch();
    const comments = useAppSelector(state => state.commentStoreSlice.comments);
    useEffect(() => {
        dispatch(commentsAction.loadComments());
    }, [])
    return (
        <>
            {comments.map((comment) => (<div key={comment.id}>{comment.body}</div>))}
        </>
    );
};