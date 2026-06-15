import { useEffect, useState } from "react";

export const JSONPlaceholderPosts = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(setPosts);
    }, []);

    return (
        <>
            <hr/>
            <div>
                {posts.map((post: any) => (
                    <div key={post.id}>
                        <h1>{post.title}</h1>
                        <p>{post.body}</p>
                        <hr/>
                    </div>
                ))}
            </div>
        </>
    );
};