import { useEffect, useState } from "react";

export const JSONPlaceholderComments = () => {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments")
            .then(res => res.json())
            .then(setComments);
    }, []);

    return (
        <>
            <hr/>
            <div>
                {comments.map((comment: any) => (
                    <div key={comment.id}>
                        <h1>{comment.name}</h1>
                        <p>{comment.body}</p>
                        <hr/>
                    </div>
                ))}
            </div>
        </>
    );
};