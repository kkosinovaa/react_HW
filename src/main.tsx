import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import UserCart from "./components/UserCart.tsx";

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/users" replace />} />
                <Route path="/users" element={<App />}>
                    <Route
                        index
                        element={<div style={{ flex: 2, paddingLeft: '20px' }}>Оберіть користувача зліва щоб побачити його корзину.</div>}
                    />
                    <Route path=":userId" element={<UserCart />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);