import {memo} from "react"; // Для оптимізації рендерів

export const UserComponent = memo(() => { // memo каже: "не малюй цей компонент заново, якщо його дані не мінялися"
    console.log("user"); // Фіксуємо рендер у консолі; буде виводитись тільки раз через memo
    return (
        <div>
            user
        </div>
    );
});