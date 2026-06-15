import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type {Cart} from "../models/types.ts";

const UserCart: React.FC = () => {
    // Дістаємо userId з URL (наприклад, з /users/5 буде "5")
    const { userId } = useParams<{ userId: string }>();
    const [carts, setCarts] = useState<Cart[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (!userId) return;

        setLoading(true);
        fetch(`https://dummyjson.com/carts/user/${userId}`)
            .then((res) => res.json())
            .then((data) => {
                setCarts(data.carts);
                setLoading(false);
            });
    }, [userId]); // Перезапускаємо ефект, коли змінюється URL параметра

    if (loading) return <div style={{ flex: 2, paddingLeft: '20px' }}>Завантаження корзини...</div>;

    if (carts.length === 0) {
        return <div style={{ flex: 2, paddingLeft: '20px' }}>У користувача #{userId} немає товарів у корзині.</div>;
    }

    return (
        <div style={{ flex: 2, paddingLeft: '20px' }}>
            <h2>Корзина користувача #{userId}</h2>
            {carts.map((cart) => (
                <div key={cart.id} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
                    <h3>Замовлення #{cart.id} (Загальна сума: ${cart.total})</h3>
                    <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                        <thead>
                        <tr style={{ borderBottom: '2px solid #ccc' }}>
                            <th>Товар</th>
                            <th>Ціна</th>
                            <th>К-сть</th>
                            <th>Сума</th>
                        </tr>
                        </thead>
                        <tbody>
                        {cart.products.map((product) => (
                            <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '8px 0' }}>{product.title}</td>
                                <td>${product.price}</td>
                                <td>{product.quantity} шт.</td>
                                <td>${product.total}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            ))}
        </div>
    );
};

export default UserCart;