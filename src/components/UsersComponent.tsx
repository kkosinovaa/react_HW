import type {UserModel} from "../models/UserModel.ts";
import {useEffect, useState} from "react";
import {getUsers} from "../service/api.ts";
import type {IUsersResponse} from "../models/IUsersResponse.ts";
import {UserComponent} from "./UserComponent.tsx";
import {useSearchParams} from "react-router-dom";

export const UsersComponent = () => {
    const [searchParams] = useSearchParams({page: '1'});
    const [users, setUsers] = useState<UserModel[]>([]);
    useEffect(() => {
        const currentPage = searchParams.get('page') || '1';
        getUsers(currentPage).then(({users}: IUsersResponse) => {
            setUsers(users)
        })
    }, [searchParams]);

    return (
        <div>
            {users.map((user: UserModel) => <UserComponent user={user} key={user.id}/>)}
        </div>
    )
}