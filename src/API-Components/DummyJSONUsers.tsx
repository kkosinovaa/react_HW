import { useEffect, useState } from "react";
import type { UserModel } from "../../models/UserModel.ts";
import { loadUsers } from "../../service/api.ts";

export const DummyJsonUsers = () => {
    const [users, setUsers] = useState<UserModel[]>([]);

    useEffect(() => {
        loadUsers().then(setUsers);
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