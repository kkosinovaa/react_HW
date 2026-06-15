import { useEffect, useState } from "react";
import type { PostModel } from "../models/PostModel";

export const PostsPage = () => {
    const [posts, setPosts] = useState<PostModel[]>([]);

    useEffect(() => {
        fetch("https://dummyjson.com/posts")
            .then(res => res.json())
            .then(data => setPosts(data.posts));
    }, []);

    return (
        <div>
            {posts.map(post => (
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
};