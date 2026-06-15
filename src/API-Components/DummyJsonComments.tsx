import { useEffect, useState } from "react";
import type { CommentModel } from "../../models/CommentModel";
import { loadComments } from "../../service/api";

export const DummyJsonComments = () => {
    const [comments, setComments] = useState<CommentModel[]>([]);

    useEffect(() => {
        loadComments().then(setComments);
    }, []);

    return (
        <div>
            {comments.map(comment => (
                <div key={comment.id}>
                    <h3>{comment.user.fullName}</h3>

                    <p>{comment.body}</p>

                    <p>Likes: {comment.likes}</p>

                    <p>Username: {comment.user.username}</p>

                    <p>Post ID: {comment.postId}</p>
                </div>
            ))}
        </div>
    );
};