import {useAppDispatch, useAppSelector} from "../redux/store.ts";
import {useEffect} from "react";
import {userActions} from "../slices/UserSlice.ts";

export const UsersComponent = () => {
    const dispatch = useAppDispatch();
    const users = useAppSelector((state) => state.userStoreSlice.users);
    useEffect(() => {
        dispatch(userActions.loadUsers());
    }, []);
    return (
        <>
            {users.map((user) => (<div key={user.id}>{user.name}</div>))}
        </>
    );
};