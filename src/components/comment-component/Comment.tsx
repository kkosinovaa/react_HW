import type {CommentsModel} from "../../models/CommentsModel.ts";

type PropType = {comment: CommentsModel};

export const Comment: FC<PropType> = ({comment}) => {
    return (
        <div className='comment'>
            <p>Number of user: {comment.id}</p>
            <h3>Name: {comment.name}</h3>
            <h3>Email: {comment.email}</h3>
            <h3>Comment: {comment.body}</h3>
        </div>
    )
}