import type {UserModel} from "../models/UserModel.ts";

interface UserComponentProps {
    user: UserModel;
}

export const UserComponent = ({user}: UserComponentProps) => {
    return (
        <div>{user.username}</div>
    )
}