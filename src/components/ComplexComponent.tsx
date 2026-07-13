import {useAppDispatch, useAppSelector} from "../redux/store.ts";
import {useEffect} from "react";
import {userActions} from "../slices/UserSlice.ts";
import {postActions} from "../slices/PostSlice.ts";
import {commentsAction} from "../slices/CommentSlice.ts";

export const ComplexComponent = () => {
    const dispatch = useAppDispatch();
    const {userStoreSlice:{users}, commentStoreSlice: {comments}, postStoreSlice: {posts}} = useAppSelector(state => state)

    useEffect(() => {
        if(!users.length){
            dispatch(userActions.loadUsers());
        };
        if(!posts.length){
            dispatch(postActions.loadPosts());
        };
        if(!comments.length){
            dispatch(commentsAction.loadComments());
        };
    }, []);
    return (
        <></>
    );
};