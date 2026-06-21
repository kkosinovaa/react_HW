import {useEffect} from "react";
import {login} from "../services/api.service.ts";

export const LoginPage = () => {

    //Для роботи взяли користувача, який є залогінений і юзаємо його поля в useEffect
    useEffect(()=>{
        login({
            username: 'emilys',
            password: 'emilyspass',
            expiresInMins: 1
        })
    }, [])
    return (
        <>LoginPage</>
    );
};