import {UserComponent} from "./UserComponent.tsx";
import {useEffect, useState} from "react"; // Дістаємо хуки

export const UsersComponent = () => {

    console.log("users"); // Фіксуємо в консолі кожен рендер цього компонента
    const [users, setUsers] = useState([]) // Створюємо стан users і setUsers

    useEffect(() => { // Хук для виконання сайдефектів
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(value => value.json()) // Конвертуємо відповідь сервера у JavaScript-об'єкт (JSON)
            .then(value =>{ // Отримуємо готовий масив юзерів
                setUsers(value) // Записуємо юзерів у стан
            })

        return () => { // Функція очищення, спрацьовує при видаленні компонента з екрану
            console.log("unsubscribed"); // Сигналізуємо, що компонент "розмонтовано"
        }
    },[]) // Запустити цей код лише один раз при появі компонента

    return (
        <div>
            UsersComponent
            <UserComponent/> {/* Рендеримо дочірній компонент */}
        </div>
    );
};