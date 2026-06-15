import type {IUsersResponse} from "../models/IUsersResponse.ts";

const url = 'https://dummyjson.com';

export const getUsers = async(page:string): Promise<IUsersResponse> =>{
    const limit = 30;
    const skip = limit * (+page) - limit;
    return await fetch(url + '/users' + `?skip=${skip}&limit=${limit}`)
        .then(value => value.json());
};