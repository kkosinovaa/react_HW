
import {useEffect} from "react";
import {loadAuthProducts, refresh} from "../services/api.service.ts";

export const AuthResoursesPage = () => {

    // useEffect з порожнім масивом залежностей [] означає, що цей код виконається лише один раз коли компонент вперше з'явиться на екрані
    useEffect(() => {
        //  Робимо першу спробу завантажити продукти з поточним токеном
        loadAuthProducts().then(products => {
            // Якщо запит пройшов успішно, просто виводимо список продуктів у консоль
            console.log(products);
        }).catch(reason => {
            //  Якщо сталася помилка
            console.log(reason); // Виводимо інфу про помилку в консоль

            //Запускаємо функцію оновлення токенів
            refresh()
                // Коли токени успішно оновилися, робимо повторну спробу завантажити продукти
                .then(() => loadAuthProducts())
                // Якщо тепер продукти завантажились успішно, виводимо їх у консоль
                .then(value => console.log(value))
        })
    }, []);
    return (
        <>AuthResoursesPage</>
    );
};