import type {FC} from 'react';
import type {TodoModel} from "../../models/TodoModel.ts";

type PropType = {todo: TodoModel}

export const Todo: FC<PropType> = ({todo}) => {
    return (
        <div className='todo'>
            <p>{todo.id}</p>
            <h2>{todo.title}</h2>
            <h3>{todo.body}</h3>
        </div>
    )
}