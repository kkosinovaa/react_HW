import { useEffect, useState } from "react";
import type { UserModel } from "../models/UserModel";

export const UsersPage = () => {
    const [users, setUsers] = useState<UserModel[]>([]);

    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then(res => res.json())
            .then(data => setUsers(data.users));
    }, []);

    return (
        <div>
            {users.map(user => (
                <div key={user.id}>
                    <h3>
                        {user.firstName} {user.lastName}
                    </h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
};