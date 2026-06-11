import type {PostModel} from "../../models/PostModel.ts";
import {useState, useEffect} from "react";
import {loadPosts} from "../../service/api.ts";
import {Post} from "../comment-component/Post.tsx";

export const PostsComponent = () => {
    const [posts, setPosts] = useState<PostModel[]>([]);

    useEffect(() => {
        loadPosts().then(response => setPosts(response));
    },[]);

    return (
        <div className='post-block'>
            {
                posts.map((post) => <Post key={post.id} post={post} />)
            }
        </div>
    )
}