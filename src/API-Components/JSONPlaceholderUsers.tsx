import { useEffect, useState } from "react";

export const JSONPlaceholderUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(setUsers);
    }, []);

    return (
        <>
            <hr/>
        <div>
            {users.map((user: any) => (
                <div key={user.id}>
                    {user.name}
                </div>
            ))}
        </div>
        </>
    );
};