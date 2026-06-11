import type {PostModel} from "../../models/PostModel.ts";
import type {FC} from "react";

type PropType = {post: PostModel};

export const Post: FC<PropType> = ({post}) => {
    return (
        <div className='post'>
            <p>{post.id}</p>
            <h3>{post.title}</h3>
            <h3>{post.body}</h3>
        </div>
    )
}