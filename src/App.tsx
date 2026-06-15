import React from 'react';
import { Outlet } from 'react-router-dom';
import UserList from "./components/UsersList.tsx";

const App: React.FC = () => {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
            <h1 style={{ textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                Дашборд Користувачів
            </h1>

            <div style={{ display: 'flex', marginTop: '20px' }}>
                <UserList />
                <Outlet />
            </div>
        </div>
    );
};

export default App;