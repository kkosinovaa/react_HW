import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import type {User} from "../models/types.ts";

const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        fetch('https://dummyjson.com/users')
            .then((res) => res.json())
            .then((data) => {
                setUsers(data.users);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Завантаження користувачів...</div>;

    return (
        <div style={{ flex: 1, borderRight: '1px solid #ccc', paddingRight: '20px' }}>
            <h2>Користувачі</h2>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {users.map((user) => (
                    <li key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                        <NavLink
                            to={`/users/${user.id}`}
                            style={({ isActive }) => ({
                                display: 'block',
                                padding: '10px',
                                textDecoration: 'none',
                                color: 'black',
                                backgroundColor: isActive ? '#e0f7fa' : 'transparent',
                                fontWeight: isActive ? 'bold' : 'normal',
                            })}
                        >
                            {user.firstName} {user.lastName} <br />
                            <small style={{ color: 'gray' }}>{user.email}</small>
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;