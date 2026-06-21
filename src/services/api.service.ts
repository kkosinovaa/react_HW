// Імпорт бібліотеки axios і допоміжних функцій
import * as axios from "axios";
import type {IUserWithTokens} from "../models/IUserWithTokens.ts";
import type {IProduct} from "../models/IProduct.ts";
import type {IProductsResponseModelType} from "../models/IProductsResponseModelType.ts";
import {retriveLocalStorage} from "./helpers.ts";
import type {ITokenPair} from "../models/ITokenPair.ts";

// Створення екземпляра Axios з базовою URL
const axiosInstance = axios.create({
    baseURL: 'https://dummyjson.com/auth',
    headers: {}
});

// interceptor, який відпрацьовує перед відправкою кожного запиту
axiosInstance.interceptors.request.use((requestObject) => {
    // Якщо запит має метод GET, додаємо до нього заголовок авторизації
    if (requestObject.method?.toUpperCase() === 'GET') {
        // Дістаємо accessToken з localStorage і формуємо рядок "Bearer і токен"
        requestObject.headers.Authorization = `Bearer ` + retriveLocalStorage<IUserWithTokens>('user').accessToken;
    }
    // Повертаємо модифікований запит, щоб axios міг його відправити
    return requestObject;
})

// Опис структури даних, які очікуються при логіні
type LoginData = {
    username: string,
    password: string,
    expiresInMins: number
}

// Функція авторизації користувача
export const login = async ({username, password, expiresInMins}: LoginData): Promise<IUserWithTokens> => {
    // Робимо post-запит на /login з даними користувача, деструктуризуємо відповідь і дістаємо data
    const {data: userWithTokens} = await axiosInstance.post<IUserWithTokens>('/login', {
        username,
        password,
        expiresInMins
    });
    console.log(userWithTokens);
    // Зберігаємо отриманого юзера разом з токенами у localStorage (перетворивши об'єкт на рядок)
    localStorage.setItem('user', JSON.stringify(userWithTokens));
    return userWithTokens;
}

// Функція завантаження продуктів
export const loadAuthProducts = async (): Promise<IProduct[]> => {
    // Робимо GET-запит на /products (тут автоматично спрацює interceptor і додасть токен)
    const {data: {products}} = await axiosInstance.get<IProductsResponseModelType>('/products');
    // Повертаємо масив продуктів, а якщо прийшов undefined то повертаємо порожній масив []
    return products ?? []
}

// Функція для оновлення  (refresh token)
export const refresh = async () => {
    // Дістаємо поточні дані юзера зі старими токенами з localStorage
    const IUserWithToken = retriveLocalStorage<IUserWithTokens>('user');

    // Робимо POST-запит на /refresh, відправляючи туди старий refreshToken
    const {data: {accessToken, refreshToken}
    } = await axiosInstance.post<ITokenPair>('/refresh', {
        refreshToken: IUserWithToken.refreshToken,
        expiresInMins: 1
    });

    console.log(accessToken);
    console.log(refreshToken);

    // Замінюємо старі токени в об'єкті на щойно отримані нові токени
    IUserWithToken.accessToken = accessToken;
    IUserWithToken.refreshToken = refreshToken;

    // Перезаписуємо оновлений об'єкт юзера назад у localStorage
    localStorage.setItem('user', JSON.stringify(IUserWithToken));
}