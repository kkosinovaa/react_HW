import {UserComponent} from "./UserComponent.tsx"; // Підключаємо дочірній компонент
import {useCallback, useEffect, useMemo, useState} from "react"; // Дістаємо хуки (додався useCallback для пам'яті функцій)

export const UsersComponent = () => {

    console.log("users"); // Фіксуємо в консолі кожен рендер
    const [users, setUsers] = useState([]) // Створюємо стан для масиву юзерів

    const arr: number[] = useMemo(() => { //Функція породжувальник, буде виконана функція яка поверне дані в масив arr
        return [11,22,33]
    },[]);
    const foo = useCallback(() => { // Кешуємо функцію тобто React не буде перестворювати її при кожному рендері
        console.log("test"); // Логіка нашої функції
    },[]) // Порожній масив означає що створи цю функцію тілки один раз на старті

    useEffect(() => { // Хук для запиту на сервер
        fetch("https://jsonplaceholder.typicode.com/users") // Запитуємо юзерів
            .then(value => value.json()) // Конвертуємо відповідь у JSON
            .then(value =>{ // Отримуємо масив даних
                setUsers(value) // Зберігаємо дані в стан
            })

        return () => { // Функція очищення
            console.log("unsubscribed"); // Пишемо лог про видалення
        }
    },[]) // Робимо запит тільки при першій появі компонента

    return (
        <div>
            UsersComponent

            <UserComponent foo={foo} arr={arr}/>
        </div>
    );
};