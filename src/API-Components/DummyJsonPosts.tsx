import { useEffect, useState } from "react";
import type { PostModel } from "../../models/PostModel";
import { loadPosts } from "../../service/api.ts";

export const DummyJsonPosts = () => {
    const [posts, setPosts] = useState<PostModel[]>([]);

    useEffect(() => {
        loadPosts().then(setPosts);
    }, []);

    return (
        <div>
            {posts.map(post => (
                <div key={post.id}>
                    <h3>{post.title}</h3>

                    <p>{post.body}</p>

                    <p>Views: {post.views}</p>

                    <p>
                        Tags: {post.tags.join(", ")}
                    </p>

                    <p>
                        Likes: {post.reactions.likes}
                    </p>
                </div>
            ))}
        </div>
    );
};